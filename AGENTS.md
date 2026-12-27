# AGENTS.md — Universal AI Agent Instructions (*Project: Seed-Walker*)

> **Single Source of Truth for AI Coding, Writing, Design & Art Agents.**  
> Loaded directly by Codex, OpenCode, Windsurf, Devin, Amp, Jules, and referenced by `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, and `.cursor/rules/seed-walker.mdc`.

---

## 1. Project Identity & Current Phase

* **Game:** *Seed-Walker* — a multi-hour rogue-lite voxel "movie-game" RPG (**Hybrid 2.5D**: 3D voxel worlds + high-detail normal-mapped `Sprite3D` + full-transform 3D voxel `.glb` vehicles).
* **Engine Target:** **Godot 4.3+ (.NET)** — **GDScript + C#** split, PC & Steam Deck first (future folder: `godot/`).
* **Current Repo Role:** Pre-production **Design Workspace** (React 19 + Vite 8 + TypeScript + Tailwind v4) housing **46** game specs/scripts/art prompts, **72** companion novel files (mirrored in `/novel/` and `/public/assets/novel/`), and **84** concept/storyboard/UI mockup images.
* **Never** break the live web workspace to reorganize docs — read [`ARCHITECTURE.md`](ARCHITECTURE.md) before moving any file.

---

## 2. Hard Invariants (NEVER Violate)

1. **Canon Name Check:** The Act I main hub is ALWAYS **`Geode-Hearth`** — **NEVER** write `Geode-Haven` (enforced by automated test).
2. **Novel Mirror Sync:** `/novel/` and `/public/assets/novel/` **must stay byte-identical**. If you edit any file in one directory, copy the exact change to the other in the same task.
3. **Do Not Break Workspace Assets:**
   * All workspace-indexed markdown files stay at the paths registered in `src/data/documents.ts`.
   * All rendered images stay in `src/assets/images/` (Vite copies them to `dist/src/assets/` via `vite.config.ts`).
   * Never rename `metadata.json` or commit secrets / `.env` files.
4. **Canonical Default Keybinds (`seed_walker_core_qol_and_controls_spec.md`):**
   * `E / Y` Interact · `Q / LB` Hearth-Spool Draw · `F / RB` Chrono-Pause · `R / D-Pad Left` Era-Shift · `V / Hold Select` Vehicle Morph · `G / D-Pad Up` P.I.P. Guide · `L / D-Pad Down` Dialogue Log · `1–4` Skills · `Tab / R3` Cycle Lock · `I / C / J / K / M` Menus.
5. **Core Gameplay Locks (Do Not Contradict):**
   * **Slots:** **`16` equipped carryover slots** (`6` Armor + `2` Weapons + `8` Jewelry) + **`11` body implants** + **`12–24` Active Backpack** + non-nesting **Data-Cubes (`Mk. I–IV`)**.
   * **Resource Pools:** `HP`, `MP`, `ST`, and `CHR` are **strictly separated**.
   * **Zero-Punishment Heart:** No lethal starvation; gear **never breaks permanently** (`Free 50% Patch` / `100% Honed Polish`); `Buyback` tab holds last **`20`** sold items at **`100%` exact refund**; **First-Time Seed Migration** pauses *after* writing a locked **`pre_migration_autosave`**.
   * **Auto-Save Triggers:** **`10 min`** wilds timer (reset on checkpoint), safe-zone/town entry (`45–60s` cooldown), dungeon enter/exit, mini-boss/dungeon boss threshold, pre-world-boss ring (`2 min` cooldown), debounced post-shop save (`1.5s` idle / close).
   * **Godot Language Split:** **GDScript** = UI, `Dialogue Manager`, `Phantom Camera`, shaders, audio, scene wiring. **C#** = `OriginShiftManager`, `DungeonGenerator`, `LootRoller`, `ScalingCalculator`, `SpectacleTelemetry`, `DialogueContextDeck`, `SaveManager`.
6. **Minimal, Surgical Edits:** Do **not** rewrite unrelated prose, silently alter pre-existing failing test expectations, or refactor working code outside the task scope.

---

## 3. Fast Orientation Before Editing

Read only what applies to your task:
* **Canon quick-check:** [`CANON_GLOSSARY.md`](CANON_GLOSSARY.md)
* **Repo layout & future Godot structure:** [`ARCHITECTURE.md`](ARCHITECTURE.md)
* **Adding/updating a workspace doc:** Update file in `public/assets/aistudio/` → register in `src/data/documents.ts` → update `WORKSPACE_DOCUMENTS.length` in `src/lib/workspaceLogic.test.ts` → log in `CHANGELOG.md`.
* **Adding concept art or UI mockups:** Save under `src/assets/images/` → register in `src/data/conceptArtData.ts` → update `ACT1_CONCEPT_ART.length` in `src/lib/workspaceLogic.test.ts`.
* **Changing canon lore/mechanics:** Follow the **Canon-Change Protocol** in [`MAINTAINERS.md`](MAINTAINERS.md).

---

## 4. Verification Commands

Run after code, data, or doc-registry changes:

```bash
npm run lint     # TypeScript strict check (tsc --noEmit)
npm run build    # Vite production build -> dist/
npm test         # Run all 19 logic & asset integrity checks
```

All **19/19** checks in `src/lib/workspaceLogic.test.ts` pass cleanly; keep assertions updated whenever adding/removing docs, images, storyboards, stems, or motifs.

---

## 5. Collaboration & Communication Tone

* Be concise, factual, and direct; preserve the warm, earnest tone of *Seed-Walker*'s world in player-facing copy.
* Note minor baked text typos inside AI-generated UI mockup images (`UI-1`–`UI-14`) as **illustrative only** — final copy always follows the locked markdown specs.
* Record meaningful milestone updates in [`CHANGELOG.md`](CHANGELOG.md).
