extends StaticBody3D

## Town Training Dummy (Step 2.1, SPEC/combat_feel_and_world_interactions.md §3).
## Displays floating damage numbers, impact flash, and rolling hit summary.

@onready var _body_mesh: MeshInstance3D = $BodyMesh
@onready var _info_label: Label3D = $InfoLabel

var _base_mat: StandardMaterial3D
var _hit_mat: StandardMaterial3D
var _flash_timer: float = 0.0

var _total_damage: int = 0
var _hit_count: int = 0
var _idle_timer: float = 0.0
const RESET_IDLE_SEC := 4.0


func _ready() -> void:
	add_to_group("damageable")
	_base_mat = StandardMaterial3D.new()
	_base_mat.albedo_color = Color(0.68, 0.54, 0.34, 1.0)
	_hit_mat = StandardMaterial3D.new()
	_hit_mat.albedo_color = Color(0.96, 0.90, 0.72, 1.0)
	if _body_mesh != null:
		_body_mesh.material_override = _base_mat
	_update_info_label()


func _process(delta: float) -> void:
	if _flash_timer > 0.0:
		_flash_timer = maxf(0.0, _flash_timer - delta)
		if _flash_timer <= 0.0 and _body_mesh != null:
			_body_mesh.material_override = _base_mat

	if _hit_count > 0:
		_idle_timer += delta
		if _idle_timer >= RESET_IDLE_SEC:
			_total_damage = 0
			_hit_count = 0
			_idle_timer = 0.0
			_update_info_label()


func take_damage(amount: int, is_heavy: bool = false, _source: Node = null) -> void:
	_total_damage += amount
	_hit_count += 1
	_idle_timer = 0.0
	_flash_timer = 0.12 if is_heavy else 0.08
	if _body_mesh != null:
		_body_mesh.material_override = _hit_mat
	_spawn_damage_number(amount, is_heavy)
	_update_info_label()


func _spawn_damage_number(amount: int, is_heavy: bool) -> void:
	var lbl := Label3D.new()
	lbl.text = "%d%s" % [amount, "!" if is_heavy else ""]
	lbl.billboard = BaseMaterial3D.BILLBOARD_ENABLED
	lbl.font_size = 56 if is_heavy else 42
	lbl.outline_size = 10
	lbl.modulate = Color(1.0, 0.82, 0.28, 1.0) if is_heavy else Color(0.98, 0.95, 0.86, 1.0)
	lbl.position = Vector3(randf_range(-0.35, 0.35), 2.15, randf_range(-0.2, 0.2))
	add_child(lbl)

	var tween := create_tween()
	tween.set_parallel(true)
	tween.tween_property(lbl, "position:y", lbl.position.y + (1.15 if is_heavy else 0.85), 0.72)
	tween.tween_property(lbl, "modulate:a", 0.0, 0.72)
	tween.chain().tween_callback(lbl.queue_free)


func _update_info_label() -> void:
	if _info_label == null:
		return
	if _hit_count == 0:
		_info_label.text = "TRAINING DUMMY"
	else:
		_info_label.text = "DUMMY · %d hits · %d dmg" % [_hit_count, _total_damage]
