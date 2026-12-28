extends CharacterBody3D

## Grey-box Hero controller (Steps 1.3 & 2.1).
## Supports walk, sprint, jump (coyote time + input buffer), ledge mantle, dodge (i-frames),
## light/heavy attacks, HP/Stamina, and hitstop loaded from res://data/combat_stats.json.

signal vitals_changed(hp: float, max_hp: float, stamina: float, max_stamina: float)

const HeroMovementConfigScript := preload("res://resources/hero_movement_config.gd")
const COMBAT_STATS_PATH := "res://data/combat_stats.json"

@export var config: HeroMovementConfigScript = preload("res://resources/default_hero_movement.tres")

@onready var _visual: Node3D = $Visual
@onready var _body_mesh: MeshInstance3D = $Visual/BodyMesh
@onready var _swing_mesh: MeshInstance3D = $Visual/SwingMesh
@onready var _cam_pivot: Node3D = $CameraPivot
@onready var _state_label: Label3D = $StateLabel

var max_hp: float = 160.0
var hp: float = 160.0
var max_stamina: float = 100.0
var stamina: float = 100.0
var _stamina_regen: float = 22.0
var _light_damage: int = 25
var _light_st_cost: float = 12.0
var _light_cooldown: float = 0.34
var _heavy_damage: int = 48
var _heavy_st_cost: float = 28.0
var _heavy_cooldown: float = 0.68
var _heavy_hold_threshold: float = 0.32
var _attack_range: float = 2.35
var _attack_radius: float = 1.15
var _light_hitstop_sec: float = 0.024
var _heavy_hitstop_sec: float = 0.065

var _attack_cooldown_timer: float = 0.0
var _swing_visual_timer: float = 0.0
var _primary_hold_timer: float = 0.0
var _primary_hold_fired_heavy: bool = false
var _hitstop_active: bool = false
var _swing_light_mat: StandardMaterial3D
var _swing_heavy_mat: StandardMaterial3D

var _coyote_timer: float = 0.0
var _jump_buffer_timer: float = 0.0
var _dodge_timer: float = 0.0
var _dodge_cooldown_timer: float = 0.0
var _iframe_timer: float = 0.0
var _dodge_hold_timer: float = 0.0
var _dodge_dir: Vector3 = Vector3.FORWARD

var _sprint_toggled: bool = false
var _is_sprinting: bool = false

var _is_mantling: bool = false
var _mantle_timer: float = 0.0
var _mantle_start: Vector3 = Vector3.ZERO
var _mantle_end: Vector3 = Vector3.ZERO

var _yaw: float = 0.0
var _pitch: float = -18.0
var _base_mat: StandardMaterial3D
var _dodge_mat: StandardMaterial3D


func _ready() -> void:
	_load_combat_stats()
	_base_mat = StandardMaterial3D.new()
	_base_mat.albedo_color = Color(0.26, 0.56, 0.72, 1.0)
	_dodge_mat = StandardMaterial3D.new()
	_dodge_mat.albedo_color = Color(0.95, 0.82, 0.32, 1.0)
	_swing_light_mat = StandardMaterial3D.new()
	_swing_light_mat.albedo_color = Color(0.98, 0.94, 0.78, 1.0)
	_swing_heavy_mat = StandardMaterial3D.new()
	_swing_heavy_mat.albedo_color = Color(1.0, 0.62, 0.22, 1.0)
	if _body_mesh != null:
		_body_mesh.material_override = _base_mat
	if _swing_mesh != null:
		_swing_mesh.visible = false
	_yaw = rotation.y
	_apply_camera_rotation()
	_emit_vitals()


func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventMouseMotion and Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT):
		_yaw -= event.relative.x * config.mouse_sensitivity
		_pitch = clampf(
			_pitch - rad_to_deg(event.relative.y * config.mouse_sensitivity),
			config.min_pitch_deg,
			config.max_pitch_deg
		)
		_apply_camera_rotation()


func _physics_process(delta: float) -> void:
	_update_stick_camera(delta)
	_update_timers(delta)

	if Input.is_action_just_pressed("sprint_toggle"):
		_sprint_toggled = not _sprint_toggled

	if Input.is_action_just_pressed("jump_grapple"):
		_jump_buffer_timer = config.jump_buffer_sec

	if Input.is_action_just_pressed("dodge") and _dodge_cooldown_timer <= 0.0 and not _is_mantling:
		_start_dodge()

	_update_attacks(delta)
	_regen_stamina(delta)

	if _is_mantling:
		_process_mantle(delta)
		_update_state_label()
		return

	if is_on_floor():
		_coyote_timer = config.coyote_time_sec
	else:
		_coyote_timer = maxf(0.0, _coyote_timer - delta)

	var move_input := Input.get_vector("move_left", "move_right", "move_forward", "move_back")
	var cam := get_viewport().get_camera_3d()
	var cam_yaw := cam.global_rotation.y if cam != null else _yaw
	var cam_basis := Basis(Vector3.UP, cam_yaw)
	var wish_dir := (cam_basis * Vector3(move_input.x, 0.0, move_input.y))
	wish_dir.y = 0.0
	if wish_dir.length_squared() > 0.001:
		wish_dir = wish_dir.normalized()

	var hold_sprint := Input.is_action_pressed("dodge") and _dodge_hold_timer >= config.sprint_hold_threshold_sec
	_is_sprinting = (hold_sprint or _sprint_toggled) and wish_dir.length_squared() > 0.01

	if _dodge_timer > 0.0:
		velocity.x = _dodge_dir.x * config.dodge_speed
		velocity.z = _dodge_dir.z * config.dodge_speed
	else:
		var target_speed := config.sprint_speed if _is_sprinting else config.walk_speed
		var target_vel := wish_dir * target_speed
		var accel := config.ground_accel if is_on_floor() else config.air_accel
		if wish_dir.length_squared() < 0.001 and is_on_floor():
			accel = config.ground_decel
		velocity.x = move_toward(velocity.x, target_vel.x, accel * delta)
		velocity.z = move_toward(velocity.z, target_vel.z, accel * delta)

	if wish_dir.length_squared() > 0.001 and _visual != null:
		var target_yaw := atan2(-wish_dir.x, -wish_dir.z)
		_visual.rotation.y = lerp_angle(_visual.rotation.y, target_yaw, clampf(config.rotation_speed * delta, 0.0, 1.0))

	if not is_on_floor():
		velocity.y -= config.gravity * delta
	elif velocity.y < 0.0:
		velocity.y = -0.1

	if _jump_buffer_timer > 0.0 and _coyote_timer > 0.0:
		velocity.y = config.jump_velocity
		_jump_buffer_timer = 0.0
		_coyote_timer = 0.0

	if not is_on_floor() and _jump_buffer_timer > 0.0 and _try_start_mantle(wish_dir):
		_jump_buffer_timer = 0.0
		_update_state_label()
		return

	move_and_slide()

	if _body_mesh != null:
		_body_mesh.material_override = _dodge_mat if _iframe_timer > 0.0 else _base_mat

	_update_state_label()


func is_invulnerable() -> bool:
	return _iframe_timer > 0.0


func _update_stick_camera(delta: float) -> void:
	var look := Input.get_vector("camera_look_left", "camera_look_right", "camera_look_up", "camera_look_down")
	if look.length_squared() > 0.001:
		_yaw -= look.x * config.stick_look_speed * delta
		_pitch = clampf(
			_pitch - rad_to_deg(look.y * config.stick_look_speed * delta),
			config.min_pitch_deg,
			config.max_pitch_deg
		)
		_apply_camera_rotation()


func _apply_camera_rotation() -> void:
	if _cam_pivot == null:
		return
	_cam_pivot.rotation = Vector3(deg_to_rad(_pitch), _yaw, 0.0)


func _update_timers(delta: float) -> void:
	_jump_buffer_timer = maxf(0.0, _jump_buffer_timer - delta)
	_dodge_timer = maxf(0.0, _dodge_timer - delta)
	_dodge_cooldown_timer = maxf(0.0, _dodge_cooldown_timer - delta)
	_iframe_timer = maxf(0.0, _iframe_timer - delta)
	_attack_cooldown_timer = maxf(0.0, _attack_cooldown_timer - delta)
	if _swing_visual_timer > 0.0:
		_swing_visual_timer = maxf(0.0, _swing_visual_timer - delta)
		if _swing_visual_timer <= 0.0 and _swing_mesh != null:
			_swing_mesh.visible = false
	if Input.is_action_pressed("dodge"):
		_dodge_hold_timer += delta
	else:
		_dodge_hold_timer = 0.0


func _load_combat_stats() -> void:
	if not FileAccess.file_exists(COMBAT_STATS_PATH):
		return
	var text := FileAccess.get_file_as_string(COMBAT_STATS_PATH)
	var parsed = JSON.parse_string(text)
	if not (parsed is Dictionary):
		return
	var hero_cfg: Dictionary = parsed.get("hero", {})
	var timing_cfg: Dictionary = parsed.get("timing", {})
	max_hp = float(hero_cfg.get("max_hp", max_hp))
	hp = max_hp
	max_stamina = float(hero_cfg.get("max_stamina", max_stamina))
	stamina = max_stamina
	_stamina_regen = float(hero_cfg.get("stamina_regen_per_sec", _stamina_regen))
	_light_damage = int(hero_cfg.get("light_damage", _light_damage))
	_light_st_cost = float(hero_cfg.get("light_stamina_cost", _light_st_cost))
	_light_cooldown = float(hero_cfg.get("light_cooldown_sec", _light_cooldown))
	_heavy_damage = int(hero_cfg.get("heavy_damage", _heavy_damage))
	_heavy_st_cost = float(hero_cfg.get("heavy_stamina_cost", _heavy_st_cost))
	_heavy_cooldown = float(hero_cfg.get("heavy_cooldown_sec", _heavy_cooldown))
	_heavy_hold_threshold = float(hero_cfg.get("heavy_hold_threshold_sec", _heavy_hold_threshold))
	_attack_range = float(hero_cfg.get("attack_range_m", _attack_range))
	_attack_radius = float(hero_cfg.get("attack_radius_m", _attack_radius))
	_light_hitstop_sec = float(timing_cfg.get("light_hitstop_ms", 24)) / 1000.0
	_heavy_hitstop_sec = float(timing_cfg.get("heavy_hitstop_ms", 65)) / 1000.0


func _regen_stamina(delta: float) -> void:
	if _attack_cooldown_timer > 0.0 or _dodge_timer > 0.0:
		return
	if stamina < max_stamina:
		stamina = minf(max_stamina, stamina + _stamina_regen * delta)
		_emit_vitals()


func _update_attacks(delta: float) -> void:
	if Input.is_action_just_pressed("heavy_attack") and _attack_cooldown_timer <= 0.0 and not _is_mantling:
		_perform_attack(true)
		return

	if Input.is_action_pressed("primary_strike"):
		_primary_hold_timer += delta
		if not _primary_hold_fired_heavy and _primary_hold_timer >= _heavy_hold_threshold and _attack_cooldown_timer <= 0.0 and not _is_mantling:
			_primary_hold_fired_heavy = true
			_perform_attack(true)
	elif Input.is_action_just_released("primary_strike"):
		if not _primary_hold_fired_heavy and _attack_cooldown_timer <= 0.0 and not _is_mantling:
			_perform_attack(false)
		_primary_hold_timer = 0.0
		_primary_hold_fired_heavy = false


func _perform_attack(is_heavy: bool) -> void:
	var cost := _heavy_st_cost if is_heavy else _light_st_cost
	if stamina < cost:
		return
	stamina = maxf(0.0, stamina - cost)
	_attack_cooldown_timer = _heavy_cooldown if is_heavy else _light_cooldown
	_emit_vitals()

	if _swing_mesh != null:
		_swing_mesh.visible = true
		_swing_mesh.material_override = _swing_heavy_mat if is_heavy else _swing_light_mat
		_swing_mesh.scale = Vector3(1.35, 1.15, 1.3) if is_heavy else Vector3.ONE
	_swing_visual_timer = 0.16 if is_heavy else 0.11

	var forward := -_visual.global_transform.basis.z if _visual != null else Vector3.FORWARD
	forward.y = 0.0
	if forward.length_squared() < 0.001:
		forward = Vector3.FORWARD
	forward = forward.normalized()

	var hit_center := global_position + Vector3(0.0, 0.9, 0.0) + forward * (_attack_range * 0.65)
	var dmg := _heavy_damage if is_heavy else _light_damage
	var hit_any := false
	for node in get_tree().get_nodes_in_group("damageable"):
		if node == self or not (node is Node3D):
			continue
		var target := node as Node3D
		var target_pos := target.global_position + Vector3(0.0, 0.9, 0.0)
		if hit_center.distance_to(target_pos) <= _attack_radius + 0.85:
			if target.has_method("take_damage"):
				target.call("take_damage", dmg, is_heavy, self)
				hit_any = true

	if hit_any:
		_trigger_hitstop(_heavy_hitstop_sec if is_heavy else _light_hitstop_sec)


func _trigger_hitstop(duration_sec: float) -> void:
	if _hitstop_active or duration_sec <= 0.0:
		return
	_hitstop_active = true
	var prev_scale := Engine.time_scale
	Engine.time_scale = 0.05
	await get_tree().create_timer(duration_sec, true, false, true).timeout
	Engine.time_scale = prev_scale
	_hitstop_active = false


func take_damage(amount: int, _is_heavy: bool = false, _source: Node = null) -> void:
	if is_invulnerable():
		return
	hp = maxf(0.0, hp - float(amount))
	_emit_vitals()


func _emit_vitals() -> void:
	vitals_changed.emit(hp, max_hp, stamina, max_stamina)


func _start_dodge() -> void:
	var move_input := Input.get_vector("move_left", "move_right", "move_forward", "move_back")
	if move_input.length_squared() > 0.01:
		var cam_basis := Basis(Vector3.UP, _yaw)
		_dodge_dir = (cam_basis * Vector3(move_input.x, 0.0, move_input.y)).normalized()
	elif _visual != null:
		_dodge_dir = (-_visual.global_transform.basis.z).normalized()
	else:
		_dodge_dir = Vector3.FORWARD

	_dodge_dir.y = 0.0
	_dodge_timer = config.dodge_duration_sec
	_iframe_timer = config.dodge_iframe_sec
	_dodge_cooldown_timer = config.dodge_cooldown_sec


func _try_start_mantle(wish_dir: Vector3) -> bool:
	var forward := wish_dir
	if forward.length_squared() < 0.01 and _visual != null:
		forward = -_visual.global_transform.basis.z
	forward.y = 0.0
	if forward.length_squared() < 0.01:
		return false
	forward = forward.normalized()

	var space := get_world_3d().direct_space_state
	var feet := global_position

	# 1. Confirm a wall directly ahead at chest height.
	var wall_query := PhysicsRayQueryParameters3D.create(
		feet + Vector3(0, 0.65, 0),
		feet + Vector3(0, 0.65, 0) + forward * config.mantle_forward_check
	)
	wall_query.exclude = [get_rid()]
	var wall_hit := space.intersect_ray(wall_query)
	if wall_hit.is_empty():
		return false

	# 2. Cast down from just past the wall edge at max mantle height.
	var probe_top := feet + forward * (config.mantle_forward_check * 0.9) + Vector3(0, config.mantle_max_height + 0.15, 0)
	var down_query := PhysicsRayQueryParameters3D.create(
		probe_top,
		probe_top + Vector3(0, -(config.mantle_max_height + 0.1), 0)
	)
	down_query.exclude = [get_rid()]
	var top_hit := space.intersect_ray(down_query)
	if top_hit.is_empty():
		return false

	var ledge_height := (top_hit.position as Vector3).y - feet.y
	if ledge_height <= 0.25 or ledge_height > config.mantle_max_height:
		return false

	_is_mantling = true
	_mantle_timer = 0.0
	_mantle_start = feet
	_mantle_end = Vector3(
		(top_hit.position as Vector3).x,
		(top_hit.position as Vector3).y + 0.02,
		(top_hit.position as Vector3).z
	)
	velocity = Vector3.ZERO
	return true


func _process_mantle(delta: float) -> void:
	_mantle_timer += delta
	var t := clampf(_mantle_timer / maxf(0.05, config.mantle_duration_sec), 0.0, 1.0)
	var eased := 1.0 - pow(1.0 - t, 3.0)
	global_position = _mantle_start.lerp(_mantle_end, eased)
	if t >= 1.0:
		_is_mantling = false


func _update_state_label() -> void:
	if _state_label == null:
		return
	var state := "IDLE"
	if _is_mantling:
		state = "MANTLE"
	elif _iframe_timer > 0.0:
		state = "DODGE (i-frame)"
	elif _swing_visual_timer > 0.0:
		state = "ATTACK"
	elif not is_on_floor():
		state = "AIR"
	elif _is_sprinting:
		state = "SPRINT"
	elif Vector2(velocity.x, velocity.z).length() > 0.2:
		state = "WALK"
	_state_label.text = state
