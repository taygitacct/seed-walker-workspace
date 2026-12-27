# MAINTAINERS.md — Governance, Sync Rules & Repo Health

**Primary Maintainer / Creative Director:** Project Owner (`Seed-Walker`)  
**Scope:** Covers the **Design Workspace App**, **Game Specification Bibles**, **Companion Novel**, **Concept/UI Art Pipeline**, and the upcoming **Godot 4.3+ .NET Client (`godot/`)**.

---

## 1. Repository Ownership Areas

| Area | Path | Source of Truth Rule |
| :--- | :--- | :--- |
| **Core Vision & Master Locks** | `public/assets/aistudio/seed_walker_master_*.md`, `CANON_GLOSSARY.md` | Maintainer sign-off required before altering pillar locks |
| **Act I–III Game Specs & UI/QoL** | `public/assets/aistudio/*.md` | Sync linked specs + `src/data/documents.ts` + `CHANGELOG.md` |
| **Companion Novel** | `novel/` *(authoring source)* → `public/assets/novel/` *(web mirror)* | **Always keep byte-identical** — never leave one directory drifted |
| **Workspace Web App** | `src/` (`components/`, `data/`, `lib/`) | Must pass `npm run lint`, `npm run build`, and doc-existence test |
| **Visual Assets & Mockups** | `src/assets/images/` | Keep filename timestamps/IDs stable once referenced in `src/data/` |
| **Godot 4 Game Client *(Planned)*** | `godot/` *(not yet created)* | Follows `seed_walker_godot4_technical_plan.md` (`M0–M2` cutline) |

---

## 2. Canon-Change Protocol *(Prevent Cross-Doc Drift)*

Whenever changing a **named place, character, slot count, currency, control keybind, core loop rule, or boss mechanic**:

1. **Check Impact:** Grep across `public/assets/aistudio/`, `novel/`, and `src/` for all references before editing.
2. **Update Single Source of Truth First:**
   * Controls → `seed_walker_core_qol_and_controls_spec.md`
   * Save / Options / Buyback → `seed_walker_menus_options_and_autosave_plan.md`
   * UI Skin Tokens / Gates / Bestiary / C# Contracts → `seed_walker_ui_cross_act_matrix.md`
   * Combat Feel / Statuses / Fast-Travel / Loadouts → `seed_walker_combat_feel_and_world_interactions.md`
   * Story / Cast / Twists (`CL-01`–`CL-19`) → `novel/stage_03_story_bible_and_canon_log.md`
3. **Sync Mirrors & Summaries:** Update `CANON_GLOSSARY.md`, any affected summary docs, and `/public/assets/novel/` if a novel file changed.
4. **Record Entry:** Add a concise bullet under `[Unreleased]` in `CHANGELOG.md`.

---

## 3. Repository Audit & Cleanup Status

Items **#1–#6** from the full repository audit are **resolved**; item **#7** remains an intentional visual-direction note:

| # | Item | Status | Resolution / Note |
| :--- | :--- | :--- | :--- |
| **1** | **Missing Concept Art Image (`T-E`)** | **Resolved** | Generated `src/assets/images/civic_plaza_tri_circle_1798414543377.jpg` (style-matched to Act I Flagon Inn Row) and updated `src/data/conceptArtData.ts` |
| **2** | **4 Stale Assertions in Test Suite** | **Resolved** | Updated `src/lib/workspaceLogic.test.ts` (`STORYBOARD_FRAMES` `8`, `ARCHITECT_REVEAL_STAGES` `6`, `ADAPTIVE_AUDIO_STEMS` `5`, `MOTIF_PRESETS` `6`) — full `npm test` passes (**18/18**) |
| **3** | **4-Stem vs. 5-Stem Audio Naming** | **Resolved** | Standardized on **`5-stem`** across all 6 referenced design docs (matches `audioData.ts` & Act I–III soundscape plans) |
| **4** | **Master Spec File Index Behind Latest Specs** | **Resolved** | Updated `seed_walker_master_specification_document_a9baa754.md` §5 with Act II/III soundscapes & art, Countess, buff aura VFX, UI/UX, Menus, UI Matrix, Pre-Godot TODO, and Waves 1–4 |
| **5** | **Novel Manuscript Word-Count Drift** | **Resolved** | Synced `Master Spec`, `documents.ts`, and both `README_NOVEL_PROGRESS.md` mirrors to exact compiled count (**`64,574`** words / `5,461` lines) |
| **6** | **Minor `package.json` Metadata** | **Resolved** | Renamed `"name"` to `"seed-walker-workspace"` and added `"test": "tsx --test src/lib/workspaceLogic.test.ts"` |
| **7** | **UI Mockup Placeholder Text** | **Intentional** | Baked labels inside `UI-1`–`UI-14` images are visual-direction mockups only; final Godot UI strings pull from locked `.md` specs |

---

## 4. Branching, Commit & Release Workflow

* **Branch Naming:** `feat/<scope>`, `docs/<scope>`, `fix/<scope>`, `art/<scope>`, `godot/<milestone-scope>` (e.g., `godot/m0-origin-shift`).
* **Commit Style (Conventional Commits):**
  * `docs(ui): lock Buyback tab refund rule`
  * `feat(godot): add 1km OriginShiftManager sector shift`
  * `fix(novel): sync SC-22 mirror between /novel and /public/assets/novel`
* **Release Tagging:**
  * Pre-production docs: `v0.x.0-preprod`
  * Godot Vertical Slice (`M0–M2`): `v0.1.0-alpha.m2`
  * Act I Complete Alpha: `v0.2.0-alpha`
* **Pre-Merge Checklist:**
  * [ ] Zero `Geode-Haven` regressions (canon is `Geode-Hearth`).
  * [ ] `/novel/` and `/public/assets/novel/` hash-checked identical (if touched).
  * [ ] `npm run lint` and `npm run build` pass.
  * [ ] Doc/image counts updated in `src/lib/workspaceLogic.test.ts` (if added/removed).
  * [ ] `CHANGELOG.md` updated for player- or studio-facing changes.

---

## 5. Novel Mirror Sync Check (Quick Command)

Run anytime novel files are edited:

```bash
diff -rq novel public/assets/novel
```

Empty output = **100% synced**.
