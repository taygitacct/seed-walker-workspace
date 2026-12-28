extends SceneTree

## Generates 8 numbered 128x128 placeholder frames + OpenGL normal maps
## under res://assets/sprites/placeholder_8dir/ using Godot's built-in Image API.
## Run: .\godot\Godot_v4.7.2-stable_win64_console.exe --headless --path godot --script res://tools/generate_8dir_placeholders.gd

const OUT_DIR := "res://assets/sprites/placeholder_8dir"
const SIZE := 128

const DIRS := [
	{"idx": 0, "name": "s",  "color": Color(0.28, 0.62, 0.80)}, # Front (facing camera)
	{"idx": 1, "name": "sw", "color": Color(0.32, 0.72, 0.64)},
	{"idx": 2, "name": "w",  "color": Color(0.46, 0.76, 0.42)},
	{"idx": 3, "name": "nw", "color": Color(0.76, 0.72, 0.34)},
	{"idx": 4, "name": "n",  "color": Color(0.84, 0.48, 0.32)}, # Back
	{"idx": 5, "name": "ne", "color": Color(0.80, 0.36, 0.48)},
	{"idx": 6, "name": "e",  "color": Color(0.64, 0.38, 0.76)},
	{"idx": 7, "name": "se", "color": Color(0.42, 0.46, 0.84)},
]

# Crisp 3x5 bitmap glyphs for digits 0-7
const DIGITS := {
	0: ["111", "101", "101", "101", "111"],
	1: ["010", "110", "010", "010", "111"],
	2: ["111", "001", "111", "100", "111"],
	3: ["111", "001", "111", "001", "111"],
	4: ["101", "101", "111", "001", "001"],
	5: ["111", "100", "111", "001", "111"],
	6: ["111", "100", "111", "101", "111"],
	7: ["111", "001", "001", "010", "010"],
}


func _init() -> void:
	var abs_dir := ProjectSettings.globalize_path(OUT_DIR)
	DirAccess.make_dir_recursive_absolute(abs_dir)

	var normal_img := _build_cylinder_normal_map()
	for entry in DIRS:
		var idx: int = entry["idx"]
		var dname: String = entry["name"]
		var col: Color = entry["color"]
		var img := _build_frame(idx, col)
		var base := "%s/chr_placeholder_idle_%s_00" % [abs_dir, dname]
		img.save_png(base + ".png")
		normal_img.save_png(base + "_n.png")
		print("Generated %s.png + _n.png" % base)

	print("Done: generated 8 direction frames + normal maps.")
	quit(0)


func _build_frame(idx: int, body_color: Color) -> Image:
	var img := Image.create(SIZE, SIZE, false, Image.FORMAT_RGBA8)
	img.fill(Color(0, 0, 0, 0))

	var dark_outline := Color(0.12, 0.11, 0.14, 1.0)
	var head_color := Color(0.95, 0.87, 0.72, 1.0)
	var cream := Color(0.98, 0.96, 0.90, 1.0)

	# Rounded body silhouette (center x=64, y=46..118)
	_fill_rect(img, 36, 48, 56, 68, dark_outline)
	_fill_rect(img, 40, 52, 48, 60, body_color)

	# Head silhouette
	_fill_rect(img, 44, 14, 40, 36, dark_outline)
	_fill_rect(img, 48, 18, 32, 28, head_color)

	# Subtle visor strip on front-facing angles (0, 1, 7)
	if idx == 0 or idx == 1 or idx == 7:
		var vx := 52
		if idx == 1:
			vx = 48
		elif idx == 7:
			vx = 58
		_fill_rect(img, vx, 26, 22, 8, Color(0.22, 0.24, 0.30, 1.0))

	# Legs
	_fill_rect(img, 42, 112, 16, 12, dark_outline)
	_fill_rect(img, 70, 112, 16, 12, dark_outline)

	# Big centered direction digit (0-7) on chest for instant visual verification
	var glyph: Array = DIGITS[idx]
	var scale := 8
	var gx0 := 64 - (3 * scale) / 2
	var gy0 := 62
	for row in range(5):
		var line: String = glyph[row]
		for col in range(3):
			if line[col] == "1":
				_fill_rect(img, gx0 + col * scale, gy0 + row * scale, scale, scale, cream)

	return img


func _build_cylinder_normal_map() -> Image:
	# Subtle OpenGL green-up cylindrical normal map so directional light wraps smoothly.
	var img := Image.create(SIZE, SIZE, false, Image.FORMAT_RGBA8)
	for y in range(SIZE):
		for x in range(SIZE):
			var nx := clampf((float(x) - 64.0) / 36.0, -0.75, 0.75)
			var ny := clampf((40.0 - float(y)) / 90.0, -0.25, 0.25)
			var nz := sqrt(maxf(0.05, 1.0 - nx * nx - ny * ny))
			var n := Vector3(nx, ny, nz).normalized()
			img.set_pixel(x, y, Color(n.x * 0.5 + 0.5, n.y * 0.5 + 0.5, n.z * 0.5 + 0.5, 1.0))
	return img


func _fill_rect(img: Image, x0: int, y0: int, w: int, h: int, color: Color) -> void:
	for y in range(maxi(0, y0), mini(SIZE, y0 + h)):
		for x in range(maxi(0, x0), mini(SIZE, x0 + w)):
			img.set_pixel(x, y, color)
