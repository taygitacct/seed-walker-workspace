class_name HeroMovementConfig
extends Resource

## Tunable movement & combat-feel values for the grey-box Hero.
## Spec citations:
##   - Walk / Sprint: SPEC/act_i_world_rules_and_economy_spine.md §5
##   - Input buffer, coyote time, ledge mantle, dodge i-frames: SPEC/combat_feel_and_world_interactions.md §1

@export_group("Locomotion")
@export var walk_speed: float = 6.0
@export var sprint_speed: float = 9.5
@export var ground_accel: float = 36.0
@export var ground_decel: float = 30.0
@export var air_accel: float = 14.0
@export var rotation_speed: float = 12.0

@export_group("Jump & Gravity")
@export var jump_velocity: float = 8.4
@export var gravity: float = 20.0
@export var coyote_time_sec: float = 0.12
@export var jump_buffer_sec: float = 0.14

@export_group("Ledge Mantle")
@export var mantle_max_height: float = 1.35
@export var mantle_forward_check: float = 0.72
@export var mantle_duration_sec: float = 0.22

@export_group("Dodge / Step-Dash")
@export var dodge_speed: float = 14.0
@export var dodge_duration_sec: float = 0.26
@export var dodge_iframe_sec: float = 0.22
@export var dodge_cooldown_sec: float = 0.45
@export var sprint_hold_threshold_sec: float = 0.24

@export_group("Camera")
@export var mouse_sensitivity: float = 0.004
@export var stick_look_speed: float = 2.6
@export var min_pitch_deg: float = -55.0
@export var max_pitch_deg: float = 20.0
