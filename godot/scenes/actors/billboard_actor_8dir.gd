extends Node3D

## Reusable 8-direction Y-billboard character with OpenGL normal-map support
## and a shadow-only capsule proxy (SPEC/godot4_technical_plan.md §3).
## Direction order (clockwise around Y from actor's forward/+Z front):
##   0: S (facing camera), 1: SW, 2: W, 3: NW, 4: N (back), 5: NE, 6: E, 7: SE

const DIR_NAMES := ["s", "sw", "w", "nw", "n", "ne", "e", "se"]

@export var sprite_base_path: String = "res://assets/sprites/placeholder_8dir/chr_placeholder_idle"
@export var facing_yaw_deg: float = 0.0
@export var auto_spin_speed_deg: float = 0.0

@onready var _sprite_mesh: MeshInstance3D = $SpriteMesh
@onready var _dir_label: Label3D = $DirLabel

var _albedo_frames: Array[Texture2D] = []
var _normal_frames: Array[Texture2D] = []
var _mat: ShaderMaterial = null
var _current_dir_idx: int = -1


func _ready() -> void:
	for dname in DIR_NAMES:
		var a_path := "%s_%s_00.png" % [sprite_base_path, dname]
		var n_path := "%s_%s_00_n.png" % [sprite_base_path, dname]
		_albedo_frames.append(load(a_path) as Texture2D)
		_normal_frames.append(load(n_path) as Texture2D)

	if _sprite_mesh != null:
		_sprite_mesh.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		var base_mat := _sprite_mesh.get_active_material(0)
		if base_mat is ShaderMaterial:
			_mat = base_mat.duplicate() as ShaderMaterial
			_sprite_mesh.set_surface_override_material(0, _mat)

	_apply_direction(0)


func _process(delta: float) -> void:
	if not is_zero_approx(auto_spin_speed_deg):
		facing_yaw_deg = wrapf(facing_yaw_deg + auto_spin_speed_deg * delta, 0.0, 360.0)

	var cam := get_viewport().get_camera_3d()
	if cam == null:
		return

	var to_cam := cam.global_position - global_position
	to_cam.y = 0.0
	if to_cam.length_squared() < 0.0001:
		return
	var cam_angle := atan2(to_cam.x, to_cam.z)
	var actor_angle := deg_to_rad(facing_yaw_deg)
	var rel_deg := wrapf(rad_to_deg(cam_angle - actor_angle), 0.0, 360.0)
	var idx := int(round(rel_deg / 45.0)) % 8
	if idx != _current_dir_idx:
		_apply_direction(idx)


func get_current_direction_index() -> int:
	return _current_dir_idx


func _apply_direction(idx: int) -> void:
	_current_dir_idx = idx
	if _mat != null and idx >= 0 and idx < _albedo_frames.size():
		if _albedo_frames[idx] != null:
			_mat.set_shader_parameter("albedo_tex", _albedo_frames[idx])
		if _normal_frames[idx] != null:
			_mat.set_shader_parameter("normal_map", _normal_frames[idx])
	if _dir_label != null:
		_dir_label.text = "%d: %s" % [idx, DIR_NAMES[idx].to_upper()]
