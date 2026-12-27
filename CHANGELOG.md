# Changelog

All notable changes to **Project: Seed-Walker** (Design Bibles, Companion Novel, Design Workspace, and future Godot 4 client) are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [Unreleased]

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
