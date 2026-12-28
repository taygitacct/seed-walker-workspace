class_name CameraPresetsResource
extends Resource

## Tunable Phantom Camera presets from SPEC/godot4_technical_plan.md §5.
## Ranges:
##   - CAM_WILDS_WIDE: distance 24-32 m, FOV 58 deg, pitch -20 deg
##   - CAM_TOWN_TIGHT: distance 9-12 m,  FOV 42 deg, pitch -16 deg

@export_group("CAM_WILDS_WIDE")
@export var wilds_wide_distance: float = 28.0
@export var wilds_wide_fov: float = 58.0
@export var wilds_wide_pitch_deg: float = -20.0

@export_group("CAM_TOWN_TIGHT")
@export var town_tight_distance: float = 10.5
@export var town_tight_fov: float = 42.0
@export var town_tight_pitch_deg: float = -16.0

@export_group("Blend")
@export var blend_duration_sec: float = 0.85
@export var yaw_offset_deg: float = 0.0
