shader_type spatial;
render_mode cull_disabled, depth_prepass_alpha;

// Hybrid 2.5D Y-Billboard character shader (SPEC/godot4_technical_plan.md §3).
// Keeps the sprite upright around world Y while facing the camera on XZ,
// with nearest filtering, alpha scissor, and OpenGL green-up normal mapping.

uniform sampler2D albedo_tex : source_color, filter_nearest, repeat_disable;
uniform sampler2D normal_map : hint_normal, filter_nearest, repeat_disable;
uniform float alpha_scissor : hint_range(0.0, 1.0) = 0.5;
uniform float normal_depth : hint_range(0.0, 2.0) = 1.0;

void vertex() {
	vec3 world_pos = (MODEL_MATRIX * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
	vec3 cam_pos = (INV_VIEW_MATRIX * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
	vec3 to_cam = cam_pos - world_pos;
	to_cam.y = 0.0;
	if (length(to_cam) < 0.0001) {
		to_cam = vec3(0.0, 0.0, 1.0);
	}
	vec3 forward = normalize(to_cam);
	vec3 up = vec3(0.0, 1.0, 0.0);
	vec3 right = normalize(cross(up, forward));

	// Preserve node scale cleanly.
	float sx = length(MODEL_MATRIX[0].xyz);
	float sy = length(MODEL_MATRIX[1].xyz);
	float sz = length(MODEL_MATRIX[2].xyz);

	mat4 billboard_model = mat4(
		vec4(right * sx, 0.0),
		vec4(up * sy, 0.0),
		vec4(forward * sz, 0.0),
		vec4(world_pos, 1.0)
	);
	MODELVIEW_MATRIX = VIEW_MATRIX * billboard_model;
	MODELVIEW_NORMAL_MATRIX = mat3(MODELVIEW_MATRIX);
}

void fragment() {
	vec4 tex = texture(albedo_tex, UV);
	ALBEDO = tex.rgb;
	ALPHA = tex.a;
	ALPHA_SCISSOR_THRESHOLD = alpha_scissor;
	NORMAL_MAP = texture(normal_map, UV).rgb;
	NORMAL_MAP_DEPTH = normal_depth;
}
