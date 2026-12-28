extends Node3D

## Configures Phantom Camera presets (CAM_WILDS_WIDE / CAM_TOWN_TIGHT) and
## blends smoothly when the Hero walks through the test doorway.

const CameraPresetsScript := preload("res://resources/camera_presets.gd")
const PCamTweenScript := preload("res://addons/phantom_camera/scripts/resources/tween_resource.gd")
const PCam3DScript := preload("res://addons/phantom_camera/scripts/phantom_camera/phantom_camera_3d.gd")

@export var presets: CameraPresetsScript = preload("res://resources/default_camera_presets.tres")
@export var hero_path: NodePath
@export var doorway_path: NodePath
@export var status_label_path: NodePath

@onready var _cam_wilds: Node3D = $CamWildsWide
@onready var _cam_town: Node3D = $CamTownTight

var _in_town_zone: bool = false
var _status_label: Label = null
var _doorway: Area3D = null
var _yaw_deg: float = 0.0
var _pitch_offset_deg: float = 0.0
const MOUSE_LOOK_SENS := 0.22
const STICK_LOOK_SPEED_DEG := 120.0


func _ready() -> void:
	var hero := get_node_or_null(hero_path) as Node3D
	_status_label = get_node_or_null(status_label_path) as Label
	_doorway = get_node_or_null(doorway_path) as Area3D

	_configure_pcam(
		_cam_wilds,
		hero,
		presets.wilds_wide_distance,
		presets.wilds_wide_fov,
		presets.wilds_wide_pitch_deg
	)
	_configure_pcam(
		_cam_town,
		hero,
		presets.town_tight_distance,
		presets.town_tight_fov,
		presets.town_tight_pitch_deg
	)

	_apply_priority()

	if _doorway != null:
		_doorway.body_exited.connect(_on_doorway_body_exited)


func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventMouseMotion and Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT):
		_yaw_deg = wrapf(_yaw_deg - event.relative.x * MOUSE_LOOK_SENS, 0.0, 360.0)
		_pitch_offset_deg = clampf(_pitch_offset_deg - event.relative.y * MOUSE_LOOK_SENS * 0.6, -28.0, 18.0)
		_apply_orbit()


func _process(delta: float) -> void:
	var look := Input.get_vector("camera_look_left", "camera_look_right", "camera_look_up", "camera_look_down")
	if look.length_squared() > 0.001:
		_yaw_deg = wrapf(_yaw_deg - look.x * STICK_LOOK_SPEED_DEG * delta, 0.0, 360.0)
		_pitch_offset_deg = clampf(_pitch_offset_deg - look.y * STICK_LOOK_SPEED_DEG * 0.6 * delta, -28.0, 18.0)
		_apply_orbit()


func _apply_orbit() -> void:
	if _cam_wilds != null and int(_cam_wilds.get("follow_mode")) == PCam3DScript.FollowMode.THIRD_PERSON:
		var wp := clampf(presets.wilds_wide_pitch_deg + _pitch_offset_deg, -55.0, -5.0)
		_cam_wilds.call("set_third_person_rotation_degrees", Vector3(wp, presets.yaw_offset_deg + _yaw_deg, 0.0))
	if _cam_town != null and int(_cam_town.get("follow_mode")) == PCam3DScript.FollowMode.THIRD_PERSON:
		var tp := clampf(presets.town_tight_pitch_deg + _pitch_offset_deg, -55.0, -5.0)
		_cam_town.call("set_third_person_rotation_degrees", Vector3(tp, presets.yaw_offset_deg + _yaw_deg, 0.0))


func _configure_pcam(pcam: Node3D, hero: Node3D, dist: float, fov: float, pitch_deg: float) -> void:
	if pcam == null:
		return
	var tween_res = PCamTweenScript.new()
	tween_res.duration = presets.blend_duration_sec
	tween_res.transition = 4 # Tween.TRANS_CUBIC
	tween_res.ease = 2 # Tween.EASE_IN_OUT
	pcam.call("set_tween_resource", tween_res)
	pcam.set("follow_offset", Vector3(0.0, 1.5, 0.0))
	pcam.call("set_spring_length", dist)
	pcam.call("set_fov", fov)
	if int(pcam.get("follow_mode")) == PCam3DScript.FollowMode.THIRD_PERSON:
		pcam.call("set_third_person_rotation_degrees", Vector3(pitch_deg, presets.yaw_offset_deg, 0.0))
	if hero != null and pcam.call("get_follow_target") == null:
		pcam.call("set_follow_target", hero)


func _on_doorway_body_exited(body: Node3D) -> void:
	if body.name != "Hero" or _doorway == null:
		return
	# Decide zone cleanly by which side of the doorway the Hero exited on
	# (south / +Z = wilds yard, north / -Z = town tight side).
	var in_town := body.global_position.z < _doorway.global_position.z
	if in_town != _in_town_zone:
		_in_town_zone = in_town
		_apply_priority()


func _apply_priority() -> void:
	if _cam_wilds != null:
		_cam_wilds.call("set_priority", 10 if _in_town_zone else 20)
	if _cam_town != null:
		_cam_town.call("set_priority", 20 if _in_town_zone else 10)
	if _status_label != null:
		if _in_town_zone:
			_status_label.text = "Camera: CAM_TOWN_TIGHT (10.5m, 42° FOV, -16°)"
		else:
			_status_label.text = "Camera: CAM_WILDS_WIDE (28m, 58° FOV, -20°)"
