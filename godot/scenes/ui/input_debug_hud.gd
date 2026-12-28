extends CanvasLayer

## Displays every Seed-Walker Input Map action as it is pressed.
## Also resolves controller LT chords (LT + X/Y/A/B = skill_1..4, LT + LB = offhand_pulse).

const MAX_HISTORY := 8
const TRACKED_ACTIONS := [
	"move_forward",
	"move_back",
	"move_left",
	"move_right",
	"sprint_toggle",
	"camera_look_left",
	"camera_look_right",
	"camera_look_up",
	"camera_look_down",
	"primary_strike",
	"heavy_attack",
	"block_parry",
	"modifier_lt",
	"offhand_pulse",
	"skill_1",
	"skill_2",
	"skill_3",
	"skill_4",
	"target_cycle",
	"interact",
	"jump_grapple",
	"dodge",
	"hearth_spool_draw",
	"chrono_pause",
	"era_shift_pulse",
	"build_mode_toggle",
	"quick_food_tonic",
	"vehicle_transform",
	"pip_guide",
	"dialogue_log",
	"race_restart",
	"menu_inventory",
	"menu_character",
	"menu_journal",
	"menu_craft",
	"menu_map",
	"pause_menu",
]

@onready var _label: Label = $PanelContainer/MarginContainer/DebugLabel

var _history: Array[String] = []


func _ready() -> void:
	_refresh_label()


func _input(event: InputEvent) -> void:
	var lt_held := Input.is_action_pressed("modifier_lt")
	if event is InputEventJoypadButton and event.pressed and lt_held:
		match event.button_index:
			JOY_BUTTON_X:
				_push_entry("skill_1 (LT+X)")
				return
			JOY_BUTTON_Y:
				_push_entry("skill_2 (LT+Y)")
				return
			JOY_BUTTON_A:
				_push_entry("skill_3 (LT+A)")
				return
			JOY_BUTTON_B:
				_push_entry("skill_4 (LT+B)")
				return
			JOY_BUTTON_LEFT_SHOULDER:
				_push_entry("offhand_pulse (LT+LB)")
				return

	for action_name in TRACKED_ACTIONS:
		if event.is_action_pressed(action_name):
			_push_entry(action_name)


func _push_entry(text: String) -> void:
	_history.push_front(text)
	if _history.size() > MAX_HISTORY:
		_history.resize(MAX_HISTORY)
	_refresh_label()


func _refresh_label() -> void:
	if _label == null:
		return
	var header := "Input Debug (press any key / controller button):"
	if _history.is_empty():
		_label.text = header + "\n  (waiting for input...)"
	else:
		_label.text = header + "\n  > " + "\n    ".join(_history)
