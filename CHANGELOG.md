# Changelog

All notable changes to **Project: Seed-Walker** (Design Bibles, Companion Novel, Design Workspace, and future Godot 4 client) are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [Unreleased]

### Changed — Step 0.4 Atomic Save & Canon Clash Cleanup
* Finished syncing remaining `meta_save.json` / `seed_save.json` mentions to atomic **`live_save.json`** + Migration-only **`meta_archive.json`** (keeping locked `pre_migration_autosave`) across `seed_walker_menus_options_and_autosave_plan.md`, `ARCHITECTURE.md`, `seed_walker_pre_godot_todo_and_staples_plan.md`, `seed_walker_ui_cross_act_matrix.md`, `seed_walker_ui_micro_specs_and_endless_balance.md`, and `seed_walker_ui_ux_and_pip_guide_spec.md`.
* Fixed last drifted canon lines: `seed_walker_master_specification_document_a9baa754.md` stacks (`999` raw / `99` food / `1` gear + `36`-slot Field Bag vs. `12–24` Migration Pack), `GearImplantsSection.tsx` (wilds gem swap returns old gem, never shatters), and *Static Tempest* unlock (`Loop 4+`) in `canonData.ts`, `audioData.ts`, `livingDialogueData.ts`, and `seed_walker_act_iii_moon_finale_script_1fa6fc5b.md`.

### Changed — Step 0.1 Build Decisions (`BUILD_PROGRESS.md` & Godot `4.7.2`)
* Created `BUILD_PROGRESS.md` recording the locked decision sheet from `GEMINI_BUILD_GUIDE.md` (recommendations accepted): **Godot `4.7.2` (standard build)**, **GDScript only** for the vertical slice, **`~5 × 5 km`** Act I map *(origin shifting dropped for now)*, **`36`-slot Field Bag** *(`12–24` limit applies only to Migration Pack)*, simple place/remove building in slice, ranged family deferred until after the slice, one preset hero in slice, single-player only, grey-box first + 1 full outfit sprite/voxel test, **`12–15 hrs` Loop 1 / `6–8 hrs` repeats**, and balance targets (`climb 0.85 / matched 1.2 / overpowered 1.8 / boss 1.05`).
* Synced `AGENTS.md`, `CANON_GLOSSARY.md`, and added a slice-override header to `public/assets/aistudio/seed_walker_godot4_technical_plan.md`. Left `novel/`, `public/assets/novel/`, and `src/` untouched.

### Fixed & Added — Full `Seed-Walker design review.md` Remediation (`61` Workspace Docs)
* **Derived Balance Math, TTK & Grinder Freedom (`src/lib/combatScaling.ts`, `CombatSystemSection.tsx`):**
  * Replaced mismatched threat math with `EnemyThreat = ExpectedHeroPower(mastery × expectedExternalPool) ÷ TargetRatio` so the Loop 1–1,000 documented table matches formulas identically **with** the external gear bonus pool included.
  * Added explicit `COMBAT_FEEL_TARGETS` (`Normal: 185 HP / 14 dmg / 4–7s TTK`, `Elite: 520 HP / 26 dmg / 14–22s TTK`, `Boss: 2,100 HP / 38 dmg / 60–110s TTK`).
  * Honored full Act I systems + grinder freedom: grinding hard in a tier legitimately reaches `2.25×+` (*God-Tier Grinder*) power for that level or zone.
* **Single-Page Conflict-Free Controls (`seed_walker_core_qol_and_controls_spec.md`):**
  * Mapped missing `Block/Parry`, `Heavy Attack`, `Off-Hand`, `Build Mode (Place/Remove/Rotate/Undo)`, `Quick Food/Tonic`, moved `Skills 1–4` to `Hold LT + Face`, moved `Interact` to `A` (bottom button), and separated `Race Restart` (`Backspace / Hold Menu`) from `R` Era-Shift.
* **Atomic Single-Snapshot Save (`seed_walker_menus_options_and_autosave_plan.md`):**
  * Replaced split wilds saves with atomic **`live_save.json`** (monotonic `commit_version`) holding the complete live character + Seed state, eliminating the gear-duplication crash window; promotes to `meta_archive.json` only after locking `pre_migration_autosave`.
* **Four Spec Clashes Resolved Across Specs, Glossary & UI:**
  * Raw material stack cap = **`999`** (`99` food/consumables, `1` gear); wilds gem swap **returns old gem to pack**; *Static Tempest* unlocks **`Loop 4+`** (or `>125%` Beacon Resonance); Options menu = **`5 tabs`**.
* **World Size, Hero Render & Pre-M0 Engine Locks (`seed_walker_godot4_technical_plan.md`):**
  * Locked **3D voxel hero w/ pixel-style shader** (matches `.glb` vehicles, eliminates ~32k sprite frames / 133 MB/set).
  * Set Act I playable basin to **`12–16 km`** (framed by `24 km` vistas) with **`G-0` Training Vault (`2.5 km` out)** so the minute-22 dungeon beat is reachable on foot.
  * Pinned **`Godot 4.3.0.stable .NET`**, added **Spike 0** C# ↔ `godot_voxel` interop check with fallback ladder, and added a live `Basalt Stalker` enemy to **M0**.
* **New Spec (`seed_walker_pre_m0_production_addendum.md`):**
  * Act I Build Mode (`12` starter blocks), digging protection + chunk-local nav rebaking, **7th Weapon Family (Ranged)**, **Split Bag (`36–48` Field Bag / `12–24` Migration Pack)**, Act I rented room + 2 planters, enemy AI rules + M0–M2 enemy/item/recipe starter tables, solo/voice/localization/creator/run-length locks, all **6 Punch It Up hooks**, and Steam AI-disclosure / Steam Deck `12 px` / blind playtest / demo cutline notes.
* **Originality & Adult Clarity Cleanup:**
  * Removed public *Butters / South Park* references and *"aw geez"* phrasing (replaced with original P.I.P. quirks), clarified **The Countess** as a **mature adult** aristocrat, and removed body-part wording across prompts, canon glossary, `conceptArtData.ts`, and synced `/novel/` ↔ `/public/assets/novel/` mirrors.
* **Tests:** Expanded `src/lib/workspaceLogic.test.ts` to validate the full Loop 1–1,000 balance table (incl. gear bonus pool), TTK bounds, grinder payoff, 7 weapon families, Split Bag constants, zero `Geode-Haven`, zero `Butters` / `aw geez` regressions, and `61` workspace docs.

### Added & Tuned — UI Micro-Specs & Endless-Play Balance Lock (`60` Workspace Docs)
* **New Spec (`seed_walker_ui_micro_specs_and_endless_balance.md`):**
  * **Vex Rival Ghost Race Split HUD:** Top-right era-skinned split ribbon, colorblind-safe deltas (`▼/●/▲`), `45%` ghost fading inside `4 m`, pause/retry safety, post-race horn card & PB persistence.
  * **Gentle `0 HP` Rescue Vignette Card:** Warm `2.5s` skippable rescue overlay w/ era-matched flavor lines, 2-column Kept vs. Modest Cost ledger (`−15%` loose SM, `0` below `40 SM`, `0%` in *Story Warmth*), and `2.0s` spawn immunity.
  * ***P.I.P. Codex Snapshot* Photo Mode & Viewer:** `P` / `Hold L3+R3` viewfinder (`18 m` leash, era filters, pose toggles, auto-discovery tags), `60`-shot profile cap, pinning, captioning & *Anchor Terrace* porch framing.
  * **Bonus Close-Outs:** `Loop 10+` *Countess* stinger & credits replay UI (`Seed Archive → Echoes`) and mouse-free Steam Deck / Gamepad focus-ring contract.
* **Endless-Play Anti-Superman Balance (`Loop 1 → 10 → 100 → 1,000+`):**
  * Added `ENDLESS_STAT_CAPS`, hyperbolic `computeArmorMitigation` (`72%` DR cap), `computeCappedExternalMultiplier` (`2.15×` asymptotic ceiling stopping multiplicative stacking blowouts), `clampEndlessSecondaryStat`, and `computeWaxWaneThreat` to `src/lib/combatScaling.ts`.
  * Capped `computePetBondBonus` utility at **`30%`** (`housingPetLogic.ts`), `computeCulinaryMasteryBonus` potency at **`110%`** (`cookingRng.ts`), and fixed `computeResonanceBudget` so **Loop 1 starts at exactly `10` Load** (`gearImplantRules.ts`).
  * Locked all remaining open tuning numbers: *P.I.P.* snacks (cozy micro-buffs only, `0%` DPS), `18–26 min` Displaced Weather shifts, `2–5` dungeon floors, `14–26%` Cursed / `4–10%` Unique pity, `G-D` Time-Echo spawn rates (`0% → 18% → 28% → 35%`), and Wave 4 cozy sink prices.
* **Tests:** Expanded `src/lib/workspaceLogic.test.ts` to **19/19 passing** checks.

### Fixed & Standardized — Audit Cleanup Queue (#1–#6)
* **Restored Missing `T-E` Concept Art:** Generated style-matched `src/assets/images/civic_plaza_tri_circle_1798414543377.jpg` (*Civic Plaza & Tri-Circle Doorway*) and updated `src/data/conceptArtData.ts`.
* **Aligned Test Suite (`18/18` Passing):** Updated stale length assertions in `src/lib/workspaceLogic.test.ts` (`STORYBOARD_FRAMES` `8`, `ARCHITECT_REVEAL_STAGES` `6`, `ADAPTIVE_AUDIO_STEMS` `5`, `MOTIF_PRESETS` `6`).
* **Standardized `5-stem` Audio Naming:** Replaced legacy `4-stem` mentions across 6 design docs to match `audioData.ts` and the Act I–III soundscape plans.
* **Synced Master Spec & Novel Count:** Updated `seed_walker_master_specification_document_a9baa754.md` §5 index with all latest specs and standardized novel manuscript word count summaries to **`64,574` words** (`5,461` lines) across Master Spec, `documents.ts`, and both `README_NOVEL_PROGRESS.md` mirrors.
* **Package Metadata:** Renamed `package.json` `"name"` to `"seed-walker-workspace"` and added `"test": "tsx --test src/lib/workspaceLogic.test.ts"`.

### Added — Studio Governance & AI Handoff Layer
* Root documentation suite: `README.md`, `MAINTAINERS.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `ARCHITECTURE.md`, `CANON_GLOSSARY.md`, and `docs/README.md`.
* Multi-agent AI instructions: universal `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, and `.cursor/rules/seed-walker.mdc`.
* Godot 4.3+ `.NET` ignore patterns added to `.gitignore` (`godot/.godot/`, `bin/`, `obj/`, export artifacts).

### Added — Pre-Godot Staples Waves 1–4 (`59` Workspace Docs)
* **Pre-Godot TODO & Game Staples Plan** (`seed_walker_pre_godot_todo_and_staples_plan.md`) tracking all four completed waves.
* **Wave 1 — Core QoL, Controls, Journal & Salvage** (`seed_walker_core_qol_and_controls_spec.md`):
  * Resolved canonical KBM/Controller keybind conflict across `Godot 4 Tech Plan` and `UI/UX Spec` (`E/Y` Interact, `Q/LB` Hearth-Spool, `F/RB` Chrono-Pause, `R/D-Pad Left` Era-Shift, `V/Hold Select` Vehicle, `G/D-Pad Up` P.I.P. Guide, `L/D-Pad Down` Dialogue Log).
  * Formal Quest/Contract Log (`[J]`) wired to P.I.P. Priority #2, Inventory QoL suite, Salvage/Dismantle with safe Gem recovery, and Dialogue History / `"Skip Seen Lines Only"`.
* **Wave 2 — Combat Feel, Statuses, Puzzles & Loadouts** (`seed_walker_combat_feel_and_world_interactions.md`):
  * Hitstop, `140 ms` input buffer, `120 ms` coyote time, `1.35 m` ledge-mantle, dodge/parry windows, and floating combat text.
  * `9` colorblind-safe status effects, 3-mode town training dummy across all hubs, breakables/cracked walls/`D4–A4–F#4–E4` switches/water/stealth rules, free Way-Lantern fast travel + `Way-Knot` dungeon recall, Cartographer's Parchment Fog-of-War, and `5` build loadouts.
* **Wave 3 — Menus, 5-Tab Options, Auto-Save & Platform** (`seed_walker_menus_options_and_autosave_plan.md` v2.0):
  * Living Title Screen, `3` profile slots, `Seed Archive`, 5-tab Options (*Gameplay & Safety*, *Display & Graphics/FSR 2*, *Accessibility & Closed Captions*, *Audio*, *Controls*), and optional *Story Warmth* Assist Mode.
  * Split atomic save architecture (`meta_save.json` / `seed_save.json` / locked `pre_migration_autosave` / rolling 3-copy backups) + anti-spam auto-save triggers (`10 min` wilds timer, safe-zone/town entry, dungeon enter/exit, mini-boss/boss/pre-world-boss thresholds, debounced post-shop save).
  * Dedicated Shop **`Buyback` tab** (`20`-item persisted buffer, `100%` exact refund, `Undo Last Sale`, rare-item hold guard).
  * Shareable Seed Codes, Medal/Achievement Ledger, Lifetime Stats, Jukebox/Sound Test, and Steam Deck Sleep/Resume & Cloud Sync rules.
* **Wave 4 — Cozy Extras, Mini-Games, Pets & Sinks** (`seed_walker_cozy_extras_and_economy_sinks.md`):
  * Act I–III Fishing mini-game & Catch Log, *Three Lanterns* tavern game, Wandering Caravan (*Lantern-Cart / Neon Van / Drift-Barge*), `5` Pet stances + *Whistle* recall, and Seed-local Town Investment upgrades + Tip Jar.

### Added — UI/UX Architecture & 14 Mockup Renders (`UI-1`–`UI-14`)
* **UI/UX, World Interaction & P.I.P. Guide Spec** (`seed_walker_ui_ux_and_pip_guide_spec.md`): Hybrid *Diegetic Field-Pack (A+B)* HUD, *Live Paper-Doll Stage*, First-Time Pre-Migration Pause & Warning Gate, and *Lantern-Line & Visor Compass* P.I.P. guide.
* **All-Acts UI/UX Implementation Matrix** (`seed_walker_ui_cross_act_matrix.md`): Exact skin tokens across Act I → II → III → *Unbound* → *Countess*, all 12 gate consoles, 36 wild species echo pairs, boss HUD tiers, 15 instanced hubs, cross-act *Rumor Ledger*, and Godot 4 C# UI contracts.
* **14 UI Mockup Renders (`UI-1`–`UI-14`)** added under `Concept Art → UI Mockups` (`src/assets/images/ui_*.jpg`).

---

## [0.2.0-preprod] — Imported Baseline Repository

### Established Pillars (From GitHub Import `taygitacct/seed-walker-workspace`)
* **Master Docs & Roadmaps:** Master Spec, Concept Outline, Act I Completion Roadmap (4 Tracks complete), *Calder Vail / The Architect* & Loop 10+ *The Countess*.
* **Three-Act Scripts, Hubs, Bestiaries & Soundscapes:** Full Act I–III screenplays, side-town/district/sector lineages & dialogues, 15 instanced hubs, Act I `24 km` frontier atlas & world rules (`Sun-Marks`), and Act I–III adaptive soundscape plans (`D4–A4–F#4–E4`).
* **Core RPG Systems:** Combat/Chrono-Pause/Unlimited Mastery, Healing/4 Pools/Hearth-Spool/Cooking RNG, 6-tier Buff & Aura VFX, `14+2` Gear Slots + `11` Body Implants, Loops/Data-Cubes/Displaced Weather, and Loop 3+ Housing & Pet Menagerie future plan.
* **Godot 4 Production Blueprint v2:** Locked Godot 4.3+ .NET (`GDScript + C#`), `1 km` origin-shifting sectors, `96–128 px+` sprites (4/8-dir), modular `.glb` transform vehicles, `Phantom Camera` presets, and `M0–M2` Vertical Slice cutline.
* **Companion Novel (Draft 1.1):** 52 scenes (`SC-01`–`SC-52`), 6 interludes (`INT-01`–`INT-06`), `SC-53` post-credits stinger, expansion bibles (Acts II & III), Canon Log (`CL-01`–`CL-19`), proofread/expansion reports, editor handoff brief, and book jackets (`NJ-A`–`NJ-E`).
* **Interactive Design Workspace:** React 19 + Vite 8 + TypeScript app featuring Document Reader, Concept Art gallery, Storyboards, Sprite Prompt parser, and interactive calculators (Loot, Combat Scaling, Cooking RNG, Gear/Implants, Frontier Map, Migration Rules, Motif Player).
