extends CanvasLayer

## Minimal bottom-left HP & Stamina bar HUD for Step 2.1.

@export var hero_path: NodePath

@onready var _hp_bar: ProgressBar = $PanelContainer/MarginContainer/VBoxContainer/HpBar
@onready var _hp_label: Label = $PanelContainer/MarginContainer/VBoxContainer/HpLabel
@onready var _st_bar: ProgressBar = $PanelContainer/MarginContainer/VBoxContainer/StBar
@onready var _st_label: Label = $PanelContainer/MarginContainer/VBoxContainer/StLabel


func _ready() -> void:
	var hero := get_node_or_null(hero_path)
	if hero != null and hero.has_signal("vitals_changed"):
		hero.connect("vitals_changed", _on_vitals_changed)
		_on_vitals_changed(
			float(hero.get("hp")),
			float(hero.get("max_hp")),
			float(hero.get("stamina")),
			float(hero.get("max_stamina"))
		)


func _on_vitals_changed(hp: float, max_hp: float, st: float, max_st: float) -> void:
	if _hp_bar != null:
		_hp_bar.max_value = max_hp
		_hp_bar.value = hp
	if _hp_label != null:
		_hp_label.text = "HP: %d / %d" % [int(round(hp)), int(round(max_hp))]
	if _st_bar != null:
		_st_bar.max_value = max_st
		_st_bar.value = st
	if _st_label != null:
		_st_label.text = "ST: %d / %d" % [int(round(st)), int(round(max_st))]
