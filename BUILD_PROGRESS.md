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
