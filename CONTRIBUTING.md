# CONTRIBUTING.md — Collaborator Onboarding Guide

Welcome to **Project: Seed-Walker**! Whether you're writing scenes, painting sprites, tuning RPG math, building the workspace app, or kicking off the Godot 4 game client, these conventions keep our team moving smoothly.

---

## 1. Setup

```bash
git clone <repo-url>
cd seed-walker-workspace
npm install
npm run dev       # Workspace app at http://localhost:3000
```

* **Before editing anything:** skim [`CANON_GLOSSARY.md`](CANON_GLOSSARY.md) (2-minute read!) and [`AGENTS.md`](AGENTS.md) if you work alongside AI coding/writing tools.

---

## 2. How Each Discipline Contributes

### Design & Systems Specs (`public/assets/aistudio/*.md`)
* Use clear markdown tables, exact numbers, and link related docs by canonical filename.
* Match existing canon locks (`Geode-Hearth`, `16+11` slots, separated `HP/MP/ST/CHR`, canonical keybinds, zero-punishment core).
* Register new docs in `src/data/documents.ts`, update `WORKSPACE_DOCUMENTS.length` in `src/lib/workspaceLogic.test.ts`, and log a line in `CHANGELOG.md`.

### Companion Novel & Narrative (`novel/` ↔ `public/assets/novel/`)
* Always edit in `novel/` first and copy identically to `public/assets/novel/`.
* Verify sync before committing: `diff -rq novel public/assets/novel` (must return empty).
* Respect locked Canon Log entries (`CL-01`–`CL-19`) in `novel/stage_03_story_bible_and_canon_log.md`.

### Art, Sprites & UI Mockups (`src/assets/images/`)
* Follow lightweight warm-weather cast wardrobe rules (no heavy winter coats or bulky plate silhouettes).
* Follow `seed_walker_godot4_technical_plan.md` §3 naming for production game sprites:  
  `chr_<id>_<anim>_<dir>_<frame>.png` + `_n.png` *(OpenGL green-up normal map, lossless, Nearest filter)*.
* Target resolutions: `128×128` hero/core cast (`8` dirs) · `96×96` secondary NPCs/wilds (`8` dirs) · `96×96` dungeon trash (`4` mirrored dirs) · `192×192+` bosses.
* Register new workspace preview images in `src/data/conceptArtData.ts` and bump `ACT1_CONCEPT_ART.length` in `src/lib/workspaceLogic.test.ts`.

### Workspace Web App (`src/`)
* TypeScript + React 19 functional components + Tailwind CSS v4 (no inline styles or extra CSS files).
* Keep simulation math in pure modules under `src/lib/` with `node:test` coverage.
* Run `npm run lint` and `npm run build` before opening a PR.

### Godot 4.3+ .NET Client (`godot/` — Upcoming `M0`)
* **GDScript:** UI controls, `Dialogue Manager`, `Phantom Camera`, shaders, audio buses, scene composition.
* **C# (.NET):** Simulation engines (`OriginShiftManager`, `DungeonGenerator`, `LootRoller`, `ScalingCalculator`, `SpectacleTelemetry`, `DialogueContextDeck`, `SaveManager`).
* Never commit `godot/.godot/`, `bin/`, `obj/`, or local export secrets.

---

## 3. Pull Request Expectations

* Keep PRs small and single-purpose (`docs`, `art`, `feat`, `fix`, `godot`).
* Describe **what changed**, **why**, and **any canon impact** in 2–4 concise bullets.
* Verify checks pass:
  ```bash
  npm run lint
  npm run build
  npx tsx --test --test-name-pattern="all workspace documents" src/lib/workspaceLogic.test.ts
  ```
* Keep UI/player-facing copy warm, concise, and free of placeholder jargon.
