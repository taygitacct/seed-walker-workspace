# AGENTS.md — Universal AI Agent Instructions (*Project: Seed-Walker*)

> **Single Source of Truth for AI Coding, Writing, Design & Art Agents.**  
> Loaded directly by Codex, OpenCode, Windsurf, Devin, Amp, Jules, and referenced by `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, and `.cursor/rules/seed-walker.mdc`.

---

## 1. Project Identity & Current Phase

* **Game:** *Seed-Walker* — a solo multi-hour rogue-lite voxel "movie-game" RPG (Act I slice target: **`~5 × 5 km` playable basin, no origin shifting for now** + grey-box first, testing one full outfit as sprites and as a voxel model + full-transform 3D voxel `.glb` vehicles).
* **Engine Target:** **Godot `4.7.2` (standard build)** — **GDScript only** for the vertical slice *(add C# later only if speed demands it)*, PC & Steam Deck first (future folder: `godot/`). *(Decisions in [`BUILD_PROGRESS.md`](BUILD_PROGRESS.md) override older spec text.)*
* **Current Repo Role:** Pre-production **Design Workspace** (React 19 + Vite 8 + TypeScript + Tailwind v4) housing **47** game specs/scripts/art prompts, **72** companion novel files (mirrored in `/novel/` and `/public/assets/novel/`), and **84** concept/storyboard/UI mockup images.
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
   * `E / A` Interact · `LMB / X` Strike · `Hold LMB / Y` Heavy · `RMB / LB` Block/Parry · `Z / LT+LB` Off-Hand · `1–4 / LT+Face` Skills · `Q / RB` Hearth-Spool · `F / RT` Chrono-Pause · `R / D-Pad Left` Era-Shift · `B / D-Pad Right` Build Mode · `X / D-Pad Down` Quick Food · `V / Hold Select` Vehicle · `G / D-Pad Up` P.I.P. · `L` Dialogue Log · `Backspace / Hold Menu` Race Restart · `I / C / J / K / M` Menus.
5. **Core Gameplay Locks (Do Not Contradict):**
   * **Slots & Split Bag:** **`16` equipped carryover slots** + **`11` body implants** + **`36`-slot Field Bag** *(play; `12–24` limit applies only to **Migration Pack** at finale)* + non-nesting **Data-Cubes (`Mk. I–IV`)** · Stacks: **`999` raw / `99` food / `1` gear** · **Ranged weapon family deferred until after the slice** (`6` melee/magic families in slice; `7` total in full design).
   * **Single-Player & Scope Locks:** **Single-player only** · **Simple place/remove block building** in the slice · **One preset hero** in the slice (leave room for creator options) · Run length target: **`12–15 hrs` Loop 1 / `6–8 hrs` repeats** · Balance targets (hero ÷ threat): **climb `0.85` / matched `1.2` / overpowered `1.8` / boss `1.05`**.
   * **Resource Pools:** `HP`, `MP`, `ST`, and `CHR` are **strictly separated**; all systems live from Act I with progression scaling and grinder freedom.
   * **Zero-Punishment Heart:** No lethal starvation; gear **never breaks permanently** (`Free 50% Patch` / `100% Honed Polish`); `Buyback` holds last **`20`** sold items at **`100%` refund**; wilds gem swap **returns old gem to pack**; **atomic `live_save.json`** prevents wilds gear duplication; **`5-tab` Options**; ***Static Tempest* unlocks `Loop 4+`**.
   * **Auto-Save Triggers:** **`10 min`** wilds timer (`live_save.json`, reset on checkpoint), safe-zone/town entry (`45–60s` cooldown), dungeon enter/exit, mini-boss/boss threshold, pre-world-boss ring (`2 min` cooldown), debounced post-shop (`1.5s` idle / close).
   * **Godot Language (Slice):** **GDScript only** for the vertical slice (**Godot `4.7.2` standard build**); add C# later only if speed demands it. *(Older specs still list C# systems like `DungeonGenerator`, `LootRoller`, `ScalingCalculator`, `SpectacleTelemetry`, `DialogueContextDeck`, `SaveManager`.)*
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
