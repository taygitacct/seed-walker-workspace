# BUILD_PROGRESS.md

Tracks locked build decisions (which override older spec text) and step-by-step progress through `GEMINI_BUILD_GUIDE.md`.

---

## Decisions

Recorded from the Decision Sheet in `GEMINI_BUILD_GUIDE.md` (using the Recommendation column where "Your call" was blank) plus the engine pin confirmed in Step 0.1.

| Topic | Decision | Source / Note |
| :--- | :--- | :--- |
| **Godot version** | **Godot `4.7.2` (standard build)** | Confirmed Step 0.1; replaces older `4.3.0.stable .NET` pin in specs |
| **Act I map size** | **About `5 × 5 km`**, not `24 × 24`. **Drop origin shifting for now.** | Overrides `12–16 km` / `24 km` and `OriginShiftManager` in older docs |
| **Code language** | **GDScript only** for the vertical slice. Add C# later only if speed demands it. | Overrides C# / .NET split in older docs |
| **Bag size** | **`36`-slot Field Bag**; the `12–24` limit applies only to the **Migration Pack**. | Aligns with `FIELD_BAG_BASE_SLOTS = 36` in `src/lib/migrationRules.ts` |
| **Building** | **Simple place and remove blocks**, in the slice. | Matches Act I Build Mode concept |
| **Ranged weapons** | **Add a ranged family after the slice.** | Deferred past `M0–M2` slice |
| **Character creator** | **One preset hero** in the slice; leave room for options. | Deferred creator UI past slice |
| **Co-op** | **Single-player only**, stated plainly. | Matches `Chrono-Pause` architecture |
| **Hero rendering** | **Grey-box first**; test one full outfit as sprites and as a voxel model. | Before committing final pipeline |
| **Run length** | Aim for **`12–15 hours` on Loop 1**, **`6–8 hours` on repeats**. | Overrides `6–8h` / `2–4h` draft in pre-M0 addendum |
| **Balance targets (hero ÷ threat)** | **Climb `0.85`**, **matched `1.2`**, **overpowered `1.8`**, **boss `1.05`**. | Used in Step 0.2 balance math |

---

## Log

- **Step 0.1 (2026-12-27):** Created `BUILD_PROGRESS.md` with the locked decision sheet (Godot `4.7.2` standard build, GDScript-only slice, `~5 × 5 km` Act I map with no origin shifting for now, `36`-slot Field Bag / `12–24` Migration Pack). Synced `AGENTS.md`, `CANON_GLOSSARY.md`, `public/assets/aistudio/seed_walker_godot4_technical_plan.md` (override note), and `CHANGELOG.md`. Left `novel/`, `public/assets/novel/`, and `src/` untouched.
- **Step 0.2 (2026-12-27):** Added `tools/reproduce_balance_table.ts` comparing current `combatScaling.ts` outputs against the proposed `BUILD_PROGRESS.md` target ratios (`climb 0.85 / matched 1.2 / overpowered 1.8 / boss 1.05`) across Loops `1, 5, 10, 25, 100, 1000` plus a brand-new Loop 1 character (`Lv 1`, `ext = 1.0`, `0.89×` vs. matched, `0.78×` vs. boss). Added a matching test in `src/lib/workspaceLogic.test.ts` without modifying any existing test expectations, `combatScaling.ts`, or doc tables (awaiting approval).
- **Step 0.4 (2026-12-27):** Verified atomic `live_save.json` + Migration-only `meta_archive.json` + locked `pre_migration_autosave` and synced remaining legacy `meta_save.json`/`seed_save.json` mentions across 6 files. Fixed remaining drifted lines for stacks (`999` raw / `99` food), lossless wilds gem swaps (no shatter), and `Static Tempest` unlock (`Loop 4+`). Confirmed zero `4-tab` Options references remain. Left `novel/` untouched.
- **Step 1.1 (2026-12-27):** Created Godot `4.7.2` (standard, GDScript-only) project in `godot/` with minimal layout (`scenes/world/test_room.tscn`, `tests/run_checks.gd`), `1280×800` viewport, and added `godot/*.exe` to `.gitignore`. Verified headless check runner exits cleanly.
- **Step 1.2 (2026-12-27):** Added all canonical controls from `SPEC/core_qol_and_controls_spec.md` §1 to `godot/project.godot` `[input]` (keyboard/mouse + controller, plus `modifier_lt` for `LT+X/Y/A/B` and `LT+LB` chords). Added `scenes/ui/input_debug_hud.tscn/.gd` showing pressed actions live on screen, extended `run_checks.gd`, and passed headless checks.
- **Step 1.3 (2026-12-27):** Added `HeroMovementConfig` resource (`resources/hero_movement_config.gd` + `default_hero_movement.tres`) with spec timings (`walk 6.0`, `sprint 9.5`, `coyote 0.12s`, `buffer 0.14s`, `mantle 1.35m`, `dodge i-frames 0.22s`), grey-box `Hero` (`scenes/actors/hero.tscn/.gd`), and updated `test_room.tscn` into a test yard with ledges (`0.8/1.2/1.35/2.2m`), gaps (`2.5/4.0m`), and stairs. Passed headless checks.
- **Step 1.4 (2026-12-27):** Installed Phantom Camera `v0.12.1.1` into `godot/addons/phantom_camera/` (enabled + `PhantomCameraManager` autoload). Added `CameraPresetsResource` (`default_camera_presets.tres`: `CAM_WILDS_WIDE` `28m / 58° / -20°`, `CAM_TOWN_TIGHT` `10.5m / 42° / -16°`, cubic blend `0.85s`), `camera_rig_controller.gd`, and a stone-arch `TestDoorway` trigger in `test_room.tscn`. Passed headless checks.
- **Step 1.5 (2026-12-27):** Added `shaders/y_billboard_normal.gdshader` (`cull_disabled`, `depth_prepass_alpha`, `filter_nearest`, OpenGL normal map), `tools/generate_8dir_placeholders.gd`, 8 numbered `128×128` placeholder PNGs + `_n.png` normal maps under `assets/sprites/placeholder_8dir/`, and reusable `scenes/actors/billboard_actor_8dir.tscn/.gd` with `ShadowProxy` (`SHADOWS_ONLY`). Placed `TestBillboardActor` in `test_room.tscn`. Passed headless checks.
- **Step 2.1 (2026-12-27):** Created `godot/data/combat_stats.json` (spec timings + slice Hero/Geode-Beetle/Basalt Stalker/Snag-Jaw stats). Added light (`LMB/X`, `25` dmg, `24 ms` hitstop) & heavy (`MMB/Y` or `Hold LMB`, `48` dmg, `65 ms` hitstop) attacks, HP/Stamina pools & `VitalsHud`, and `TrainingDummy` with floating damage numbers & flash. Passed headless checks.
