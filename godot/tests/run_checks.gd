extends SceneTree

## Headless check runner for Seed-Walker (Godot 4.7.2, GDScript).
## Exits with code 0 when all checks pass, code 1 if any check fails.

const REQUIRED_ACTIONS := [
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

var _failures: Array[String] = []
var _passed: int = 0


func _init() -> void:
	_check_project_settings()
	_check_input_map()
	_check_movement_config()
	_check_combat_stats()
	_check_camera_presets()
	_check_billboard_actor()
	_check_main_scene()

	if _failures.is_empty():
		print("PASS: %d/%d checks passed." % [_passed, _passed])
		quit(0)
	else:
		for msg in _failures:
			push_error("FAIL: " + msg)
		print("FAIL: %d passed, %d failed." % [_passed, _failures.size()])
		quit(1)


func _assert_true(condition: bool, label: String) -> void:
	if condition:
		_passed += 1
		print("  [OK] " + label)
	else:
		_failures.append(label)
		print("  [FAIL] " + label)


func _check_project_settings() -> void:
	var project_name := str(ProjectSettings.get_setting("application/config/name", ""))
	_assert_true(project_name == "Seed-Walker", "Project name is 'Seed-Walker'")

	var main_scene := str(ProjectSettings.get_setting("application/run/main_scene", ""))
	_assert_true(main_scene == "res://scenes/world/test_room.tscn", "Main scene points to test_room.tscn")

	var width := int(ProjectSettings.get_setting("display/window/size/viewport_width", 0))
	var height := int(ProjectSettings.get_setting("display/window/size/viewport_height", 0))
	_assert_true(width == 1280 and height == 800, "Viewport size is 1280x800")


func _check_input_map() -> void:
	for action_name in REQUIRED_ACTIONS:
		var exists := InputMap.has_action(action_name)
		var events := InputMap.action_get_events(action_name) if exists else []
		_assert_true(exists and not events.is_empty(), "Input action '%s' exists with events" % action_name)


func _check_movement_config() -> void:
	var cfg := load("res://resources/default_hero_movement.tres") as Resource
	_assert_true(cfg != null, "default_hero_movement.tres loads as Resource")
	if cfg == null:
		return
	_assert_true(is_equal_approx(float(cfg.get("walk_speed")), 6.0), "Hero walk_speed is 6.0 m/s")
	_assert_true(is_equal_approx(float(cfg.get("sprint_speed")), 9.5), "Hero sprint_speed is 9.5 m/s")
	_assert_true(is_equal_approx(float(cfg.get("coyote_time_sec")), 0.12), "Hero coyote_time_sec is 0.12 s")
	_assert_true(is_equal_approx(float(cfg.get("jump_buffer_sec")), 0.14), "Hero jump_buffer_sec is 0.14 s")
	_assert_true(is_equal_approx(float(cfg.get("mantle_max_height")), 1.35), "Hero mantle_max_height is 1.35 m")
	_assert_true(is_equal_approx(float(cfg.get("dodge_iframe_sec")), 0.22), "Hero dodge_iframe_sec is 0.22 s")


func _check_combat_stats() -> void:
	_assert_true(FileAccess.file_exists("res://data/combat_stats.json"), "combat_stats.json exists")
	if not FileAccess.file_exists("res://data/combat_stats.json"):
		return
	var parsed = JSON.parse_string(FileAccess.get_file_as_string("res://data/combat_stats.json"))
	_assert_true(parsed is Dictionary, "combat_stats.json parses as Dictionary")
	if not (parsed is Dictionary):
		return
	var timing: Dictionary = parsed.get("timing", {})
	var hero_cfg: Dictionary = parsed.get("hero", {})
	var enemies: Dictionary = parsed.get("enemies", {})
	_assert_true(int(timing.get("light_hitstop_ms", 0)) == 24, "light_hitstop_ms is 24")
	_assert_true(int(timing.get("heavy_hitstop_ms", 0)) == 65, "heavy_hitstop_ms is 65")
	_assert_true(int(hero_cfg.get("max_hp", 0)) == 160, "hero max_hp is 160")
	_assert_true(enemies.has("basalt_stalker") and enemies.has("geode_beetle") and enemies.has("snag_jaw"), "combat_stats.json has all 3 slice enemies")


func _check_camera_presets() -> void:
	_assert_true(FileAccess.file_exists("res://addons/phantom_camera/plugin.cfg"), "Phantom Camera addon plugin.cfg exists")
	_assert_true(ProjectSettings.has_setting("autoload/PhantomCameraManager"), "PhantomCameraManager autoload registered")

	var presets := load("res://resources/default_camera_presets.tres") as Resource
	_assert_true(presets != null, "default_camera_presets.tres loads as Resource")
	if presets == null:
		return
	var wd := float(presets.get("wilds_wide_distance"))
	var td := float(presets.get("town_tight_distance"))
	_assert_true(wd >= 24.0 and wd <= 32.0, "CAM_WILDS_WIDE distance in 24-32m range")
	_assert_true(is_equal_approx(float(presets.get("wilds_wide_fov")), 58.0), "CAM_WILDS_WIDE FOV is 58")
	_assert_true(is_equal_approx(float(presets.get("wilds_wide_pitch_deg")), -20.0), "CAM_WILDS_WIDE pitch is -20")
	_assert_true(td >= 9.0 and td <= 12.0, "CAM_TOWN_TIGHT distance in 9-12m range")
	_assert_true(is_equal_approx(float(presets.get("town_tight_fov")), 42.0), "CAM_TOWN_TIGHT FOV is 42")
	_assert_true(is_equal_approx(float(presets.get("town_tight_pitch_deg")), -16.0), "CAM_TOWN_TIGHT pitch is -16")


func _check_billboard_actor() -> void:
	_assert_true(FileAccess.file_exists("res://shaders/y_billboard_normal.gdshader"), "Y-billboard shader exists")
	var dirs := ["s", "sw", "w", "nw", "n", "ne", "e", "se"]
	for d in dirs:
		var a := "res://assets/sprites/placeholder_8dir/chr_placeholder_idle_%s_00.png" % d
		var n := "res://assets/sprites/placeholder_8dir/chr_placeholder_idle_%s_00_n.png" % d
		_assert_true(FileAccess.file_exists(a) and FileAccess.file_exists(n), "8-dir placeholder '%s' + normal exist" % d)

	var bb_scene := load("res://scenes/actors/billboard_actor_8dir.tscn") as PackedScene
	_assert_true(bb_scene != null, "billboard_actor_8dir.tscn loads")
	if bb_scene == null:
		return
	var bb := bb_scene.instantiate()
	var sprite := bb.get_node_or_null("SpriteMesh") as GeometryInstance3D
	var proxy := bb.get_node_or_null("ShadowProxy") as GeometryInstance3D
	_assert_true(sprite != null and sprite.cast_shadow == GeometryInstance3D.SHADOW_CASTING_SETTING_OFF, "SpriteMesh has cast_shadow OFF")
	_assert_true(proxy != null and proxy.cast_shadow == GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY, "ShadowProxy has SHADOWS_ONLY")
	bb.free()


func _check_main_scene() -> void:
	var packed := load("res://scenes/world/test_room.tscn") as PackedScene
	_assert_true(packed != null, "test_room.tscn loads as PackedScene")
	if packed == null:
		return

	var instance := packed.instantiate()
	_assert_true(instance != null, "test_room.tscn instantiates")
	if instance == null:
		return

	_assert_true(instance.has_node("WorldEnvironment"), "TestRoom has WorldEnvironment")
	_assert_true(instance.has_node("SunLight"), "TestRoom has SunLight")
	_assert_true(instance.has_node("Floor"), "TestRoom has Floor")
	_assert_true(instance.has_node("Hero"), "TestRoom has Hero")
	if instance.has_node("Hero"):
		var hero := instance.get_node("Hero")
		_assert_true(hero.get_script() != null, "Hero script loaded without parse errors")
	_assert_true(instance.has_node("Ledges"), "TestRoom has Ledges")
	_assert_true(instance.has_node("Gaps"), "TestRoom has Gaps")
	_assert_true(instance.has_node("Stairs"), "TestRoom has Stairs")
	_assert_true(instance.has_node("InputDebugHud"), "TestRoom has InputDebugHud")
	_assert_true(instance.has_node("TestDoorway"), "TestRoom has TestDoorway")
	_assert_true(instance.has_node("CameraRig"), "TestRoom has CameraRig")
	_assert_true(instance.has_node("CameraRig/CamWildsWide"), "CameraRig has CamWildsWide")
	_assert_true(instance.has_node("CameraRig/CamTownTight"), "CameraRig has CamTownTight")
	if instance.has_node("CameraRig/CamWildsWide") and instance.has_node("CameraRig/CamTownTight"):
		var wilds := instance.get_node("CameraRig/CamWildsWide")
		var town := instance.get_node("CameraRig/CamTownTight")
		_assert_true(int(wilds.get("follow_mode")) == 6, "CamWildsWide follow_mode is THIRD_PERSON (6)")
		_assert_true(int(town.get("follow_mode")) == 6, "CamTownTight follow_mode is THIRD_PERSON (6)")
		_assert_true((wilds.get("follow_offset") as Vector3).y >= 1.0, "CamWildsWide follow_offset raised above floor")
		_assert_true((town.get("follow_offset") as Vector3).y >= 1.0, "CamTownTight follow_offset raised above floor")
	_assert_true(instance.has_node("CameraRig/MainCamera/PhantomCameraHost"), "MainCamera has PhantomCameraHost")
	_assert_true(instance.has_node("TestBillboardActor"), "TestRoom has TestBillboardActor")
	_assert_true(instance.has_node("TrainingDummy"), "TestRoom has TrainingDummy")
	_assert_true(instance.has_node("VitalsHud"), "TestRoom has VitalsHud")
	instance.free()
