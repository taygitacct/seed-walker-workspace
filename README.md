# Seed-Walker

> *A multi-hour "movie-game" rogue-lite voxel RPG & companion novel — blending the seeded exploration of **Minecraft**, the crafting depth of **Terraria**, the expressive visible gear of **AQ3D**, and the heart of **Free Guy** and **Ready Player One**.*

[![Stack: React + Vite](https://img.shields.io/badge/Workspace-React_19_+_Vite_8-1e252b?style=flat-square)](#running-the-workspace-app)
[![Target Engine: Godot 4.3+ .NET](https://img.shields.io/badge/Game_Target-Godot_4.3+_.NET_(GDScript_+_C%23)-478cbf?style=flat-square)](ARCHITECTURE.md)
[![Status: Pre-Production Locked](https://img.shields.io/badge/Status-Pre--Production_Locked_(Ready_for_M0)-c9a75a?style=flat-square)](#project-status)

---

## Quick Overview

**Seed-Walker** takes a solo, unscheduled sleeper (*"The Unlisted Boot"*) and their earnest lantern/drone companion **P.I.P.** across three compressed voxel layers — **Act I: The Underworld (*Geode-Hearth*)**, **Act II: The Overworld (*New Babel*)**, and **Act III: The Moon (*Crater-01*)** — ending in a **60-second Seed Migration** where storage bases wipe and you carry only what fits on your back, in your Data-Cubes, and in permanent mastery.

Across **Loops 1 → 10+**, the world evolves through *Displaced Weather*, *déjà vu* cast lines, **Calder Vail (*The Architect*)** and his trademark *Golden Spectacles*, the Loop 6+ **Unbound** endgame (*The White Atrium*), and the secret Loop 10+ post-credits reveal (**The Countess**).

---

## Project Status

| Pillar | Current State | Verified Count |
| :--- | :--- | :--- |
| **Game Design & Pre-Production Bibles** | **Locked (Waves 1–4 + Micro-Specs + Endless Balance)** | **46** docs (`public/assets/aistudio/`) |
| **Companion Novel** | **Draft 1.1 Compiled + Synced (`SC-01`–`52`, `INT-01`–`06`, `SC-53`)** | **72** files (`novel/` ↔ `public/assets/novel/`, **64,574** words) |
| **Visuals & UI Mockups** | **Storyboards + Concept Art + `UI-1`–`UI-14` Mockups** | **84** image assets (`src/assets/images/`, `8` storyboards, `76` catalog entries) |
| **Interactive Design Workspace** | **Live Web App (React 19 + TypeScript + Tailwind v4)** | **60** indexed docs · **19** components · **12** data modules |
| **Godot 4.3+ .NET Game Client** | **Architected — Cleared for `M0` Vertical Slice** | Target directory: `godot/` *(not yet scaffolded)* |

---

## Repository Map

```text
/
├── README.md                     # Project overview, quickstart & status (this file)
├── AGENTS.md                     # Universal AI agent operating manual (Codex, Cursor, OpenCode, etc.)
├── CLAUDE.md                     # Claude Code instructions (references AGENTS.md)
├── GEMINI.md                     # Gemini CLI / AI Studio instructions (references AGENTS.md)
├── .github/copilot-instructions.md  # GitHub Copilot instructions (references AGENTS.md)
├── .cursor/rules/seed-walker.mdc # Cursor project rules (references AGENTS.md)
├── MAINTAINERS.md                # Governance, canon-change protocol, sync rules & drift tracker
├── CHANGELOG.md                  # Chronological project history (Keep a Changelog format)
├── CONTRIBUTING.md               # Onboarding & PR guide for writers, artists, designers & devs
├── ARCHITECTURE.md               # Workspace <-> Novel <-> Godot 4 bridge & future folder layout
├── CANON_GLOSSARY.md             # Zero-hallucination 1-page canon reference sheet
├── docs/README.md                # Fast index into every design, script, art & novel category
│
├── public/assets/aistudio/       # 46 canonical game specs, screenplays, hub/audio plans & prompts
├── public/assets/novel/          # Web-served mirror of /novel/ (must stay byte-identical!)
├── novel/                        # Authoring source for the Companion Novel (72 markdown files)
├── src/                          # React + Vite interactive design workspace & calculators
│   ├── assets/images/            # Storyboard, concept art, book jacket & UI mockup images
│   ├── components/               # 19 workspace views & interactive simulators
│   ├── data/                     # 12 structured catalogs (documents.ts, conceptArtData.ts, etc.)
│   └── lib/                      # Pure simulation helpers + node:test suite
└── (future) godot/               # Godot 4.3+ .NET game client (see ARCHITECTURE.md)
```

---

## Running the Workspace App

**Prerequisites:** Node.js 20+ (or Bun)

```bash
npm install
npm run dev          # Starts Vite dev server at http://localhost:3000
npm run lint         # Type-check with TypeScript (tsc --noEmit)
npm run build        # Production bundle -> dist/ (copies src/assets/)
npm test             # Run all 19 logic & asset integrity checks
```

> **Note:** No API key is required to browse documents, concept art, UI mockups, calculators, or audio motif demos. `.env.example` exists only for optional runtime environment variables.

---

## Where to Start Reading

| If You Are… | Read First |
| :--- | :--- |
| **A new collaborator or AI agent** | [`AGENTS.md`](AGENTS.md) → [`CANON_GLOSSARY.md`](CANON_GLOSSARY.md) → [`ARCHITECTURE.md`](ARCHITECTURE.md) |
| **Building the Godot 4 game (`M0–M2`)** | `public/assets/aistudio/seed_walker_godot4_technical_plan.md` → `seed_walker_core_qol_and_controls_spec.md` → `seed_walker_ui_cross_act_matrix.md` |
| **Designing UI, menus, or art** | `seed_walker_ui_ux_and_pip_guide_spec.md` → `seed_walker_menus_options_and_autosave_plan.md` → `Concept Art → UI Mockups (UI-1–UI-14)` |
| **Writing dialogue or story** | `novel/stage_02_character_bibles.md` → `novel/stage_03_story_bible_and_canon_log.md` → `seed_walker_act_i_living_dialogue_and_enemy_lore.md` |
| **Maintaining repo hygiene / releases** | [`MAINTAINERS.md`](MAINTAINERS.md) → [`CONTRIBUTING.md`](CONTRIBUTING.md) → [`CHANGELOG.md`](CHANGELOG.md) |

---

## Next Studio Milestone: Godot 4 `M0` Vertical Slice

All pre-Godot design waves (Waves 1–4) are locked. Keep the first playable prototype laser-focused:

1. Create `godot/` using official **Godot 4.3+ (.NET)** + `godot_voxel`.
2. Prove **1 km origin-shifting sector**, **Hero walking + mining Sun-Ore**, **P.I.P. following + Lantern-Line guide**, **1 *Hearth-Spool* Draw**, and **`Phantom Camera` wide ↔ tight blend**.
3. Follow the exact `M0 → M1 → M2` cutline in `public/assets/aistudio/seed_walker_godot4_technical_plan.md`.

---

## License & Ownership

Private creative IP — **Project: Seed-Walker**. All narrative, visual concepts, specs, and workspace code remain the property of the repository maintainer unless explicitly licensed otherwise.
