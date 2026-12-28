# ARCHITECTURE.md — Workspace, Novel & Godot 4 Monorepo Guide

This document explains how **Project: Seed-Walker** keeps its **Design Workspace**, **Companion Novel**, **Art Pipeline**, and upcoming **Godot 4.3+ .NET Game Client** organized cleanly inside one repository—**without breaking live URLs or existing assets**.

---

## 1. Current Layout *(Live & Verified)*

```text
seed-walker-workspace/
├── public/assets/aistudio/     # Source-of-truth Game Design Docs, Scripts, Audio & Art Prompts (45 files)
├── public/assets/novel/        # Served mirror of /novel/ for the web app reader (72 files)
├── novel/                      # Authoring source for Companion Novel Draft 1.1 (72 files)
├── src/
│   ├── assets/images/          # Bundled/copied images for Storyboards, Concept Art & UI-1–UI-14 (83 files)
│   ├── components/             # React 19 UI views (Reader, Systems calculators, Concept Art, Sprite Parser)
│   ├── data/                   # Typed catalogs indexing docs, images, canon, audio, combat & gear
│   └── lib/                    # Pure simulation logic (scaling, RNG, loot, migration, frontier) + tests
└── [root governance docs]      # README, AGENTS, CLAUDE, GEMINI, MAINTAINERS, CHANGELOG, CONTRIBUTING, etc.
```

> **Why we did NOT move `public/assets/` or `src/assets/images/`:**  
> The live React/Vite workspace fetches markdown directly from `/assets/aistudio/*.md` and `/assets/novel/*.md`, and `vite.config.ts` copies `src/assets/` into `dist/src/assets/` at build time. Keeping those paths stable prevents broken links, broken builds, and noisy git churn while we transition into Godot.

---

## 2. Target Studio Monorepo Layout *(When `godot/` Starts at `M0`)*

Add new game-production folders **alongside** the workspace app so writers/designers keep using the live web app while engineers build the playable game:

```text
seed-walker-workspace/
├── [root governance + AI guides]
├── public/assets/aistudio/     # Design bibles (unchanged — single source of truth!)
├── novel/ ↔ public/assets/novel/
├── src/                        # Interactive Design Workspace (unchanged)
├── godot/                      # NEW at M0 — Official Godot 4.3+ .NET project
│   ├── project.godot
│   ├── addons/                 # godot_voxel, dialogue_manager, phantom_camera, proton_scatter
│   ├── autoload/               # SaveManager.cs, SeedManager.cs, DayCycleManager.gd, WeatherManager.gd,
│   │                           # SoundscapeManager.gd, ChronoPauseManager.gd, HubStateManager.cs,
│   │                           # DialogueBridge.cs, InputRouter.gd
│   ├── core/                   # C# engines (DungeonGenerator, LootRoller, ScalingCalculator, qol/, combat/, extras/)
│   ├── data/                   # JSON exported from design tables -> imported to .tres Resources
│   ├── dialogue/               # .dialogue scripts wired to Dialogue Manager
│   ├── resources/              # .tres schemas (UiEraSkinResource, ItemBase, ResidentProfile, VehicleLoadout)
│   ├── scenes/                 # actors/, vehicles/, hubs/, world/, ui/
│   ├── shaders/                # y_billboard_normal.gdshader, quilt_ceiling.gdshader, voxel_rim.gdshader
│   └── assets/                 # Runtime-imported sprites/ (_n.png), voxels/ (.glb), audio/ (.ogg/.wav)
├── art-source/                 # NEW at M1 — Raw editable .vox (MagicaVoxel), .bbmodel (Blockbench), .aseprite, DAW stems
└── tools/                      # NEW at M1 — Batch turntable exporters, JSON->.tres converters, novel sync script
```

---

## 3. Data Flow Between Disciplines

```text
Design Specs (public/assets/aistudio/*.md)
       │
       ├──► Workspace App (src/data/*.ts + src/lib/*.ts) ──► Interactive tuning & review
       │
       └──► Exported Tables (tools/ -> godot/data/*.json) ──► Godot 4 (.tres + C# Simulation)

Art Source (art-source/*.bbmodel, *.vox)
       │
       └──► Batch Turntable Packer (tools/) ──► godot/assets/sprites/* (+ _n.png normal maps)
                                           └──► src/assets/images/* (optional workspace previews)

Companion Novel (novel/*.md)
       │
       └──► Mirror copy ──► public/assets/novel/*.md ──► Workspace Reader & Story/Dialogue checks
```

---

## 4. Key Runtime Architecture Locks (*Godot 4.3+ .NET*)

* **World Scale:** `24 km × 24 km` basin (`-120 m → +220 m` verticality) via **`1 km × 1 km` Origin-Shifting sectors** (`OriginShiftManager.cs`), zero float jitter.
* **Rendering:** Hybrid 2.5D — `godot_voxel` terrain + Y-billboard normal-mapped `Sprite3D` (`Shadows Only` proxy capsule) + full-transform 3D voxel `.glb` vehicles (no peeking pilot).
* **Persistence (`user://saves/slot_0X/`):**
  * `live_save.json` *(single atomic commit with monotonic `commit_version` — complete live character + active Seed + `Buyback` 20-item buffer + Seed-local Town Investments)*
  * `meta_archive.json` *(permanent cross-loop archive promoted only at Seed Migration)*
  * `pre_migration_autosave/` *(locked snapshot captured before Act III Seed Migration)*
  * `backups/` *(rolling 3-copy atomic write ring)*
  * `settings.json` *(global 5-tab Options, synced for Steam Cloud)*
* **UI Spatial Invariant:** Fixed pixel coordinates across all 5 visual skins (`act1_brass`, `act2_neon`, `act3_ceramic`, `unbound_prism`, `countess_crimson`).
