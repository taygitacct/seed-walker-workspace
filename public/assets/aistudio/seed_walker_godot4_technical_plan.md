# PROJECT: SEED-WALKER — GODOT 4 TECHNICAL ARCHITECTURE PLAN

**Document Type:** Engine Decision, Technical Architecture & Production Research  
**Locked Engine:** **Godot 4** (Desktop / PC-First — GDScript primary, optional C# for heavy utilities)  
**Locked Visual Direction:** **Hybrid 2.5D** — 3D Voxel Environments & Instanced Hubs + Multi-View Billboarded "3D" Sprites  
**Status:** Active Blueprint (Pre-Production)

---

## 1. ENGINE DECISION & HONEST ASSESSMENT

*Seed-Walker* combines three-layered vertical voxel exploration, always-instanced town interiors (*The Amber / Neon / Zero-G Flagon*), Diablo 1–style procedural dungeon dives, branching Loop 2+ dialogue, and a **Hybrid 2.5D** presentation blending **3D voxel worlds** with **multi-view lit sprites**.

### Why Godot 4 Fits Well
* **Scene-First Instancing:** Godot's PackedScene architecture maps 1:1 to *Seed-Walker*'s always-instanced hubs (Bar, Inn, Store, Appraisal Hall, Vehicle Bay) and disposable procedural dungeon floors.
* **Native HD-2D Tooling:** Built-in `Sprite3D` / `AnimatedSprite3D`, `Camera3D`, real-time `OmniLight3D` / `SpotLight3D`, `WorldEnvironment` (fog, glow, color grading per Era), and `AnimationPlayer` suit the 3D-voxel + sprite hybrid naturally.
* **Lean & Open-Source:** Zero royalties, zero license thresholds, fast iteration, clean git-friendly text scene files (`.tscn` / `.tres`), and strong community RPG plugins.

### Honest Trade-Offs & Risks to Manage Early
* **Web/Browser Export Friction:** Multi-threaded C++ voxel addons (like Zylann's `godot_voxel`) require custom `wasm32` export templates and strict `SharedArrayBuffer` hosting headers (`COOP` / `COEP`). **Plan as PC / Steam-first**, keeping browser builds out of the critical path (or scoped down to non-threaded subsets).
* **Sprite Production Is the True Bottleneck:** Hand-authoring **8 angles × animations × AQ3D-style modular cosmetics** multiplies asset volume quickly. Mitigate by **baking 8-direction sheets + normal maps from Blockbench/MagicaVoxel models** or limiting visible modular layers to high-impact silhouette slots (helmet/visor, cloak, weapon, palette swaps).
* **No Out-of-the-Box Normal-Mapped Y-Billboard:** Godot 4's default `Sprite3D` needs a short custom `Spatial Shader` override and a shadow-proxy mesh workaround to avoid self-shadowing artifacts. Solve this **once in Week 1** as a reusable base character scene.

---

## 2. HYBRID 2.5D RENDERING & SPRITE PIPELINE

### Core `Sprite3D` / `AnimatedSprite3D` Rules
* **Billboard Mode:** Use **Y-Billboard** so characters pivot horizontally toward the camera without tilting backward under an angled third-person/isometric view.
* **Texture Filtering:** Set to `Nearest` for crisp pixel silhouettes and clear readability against lit 3D voxel stone.
* **Alpha Cut:** Set to **`Scissor`** or **`Opaque Pre-Pass`** (never soft alpha blend for opaque bodies) so sprites write cleanly into the depth buffer and stop clipping weirdly behind tavern tables or doorway frames.
* **Shadow Casting Fix (Avoid Self-Shadowing):** Disable `Cast Shadow` on the visible `Sprite3D` itself. Attach an invisible, simplified capsule or low-poly plane child node set to **`Shadows Only`** (`cast_shadow = SHADOW_CASTING_SETTING_SHADOWS_ONLY`) so characters cast crisp, stable ground shadows without distorted self-shadow smears.
* **Normal-Mapped Y-Billboard Shader:** Apply a custom `Spatial Shader` override (`render_mode cull_disabled, depth_prepass_alpha;`) that computes the Y-billboard `MODELVIEW_MATRIX` and applies `NORMAL_MAP = texture(normal_map, UV).rgb;` so *Sun-Crystal* amber, *New Babel* neon-cyan, and *Moon* starlight light each side of the sprite dynamically.
  * *Texture Import Note:* Godot 4 expects **OpenGL-style normal maps** (green channel pointing up). Use uncompressed or Lossless compression on normal maps so blocky compression artifacts do not break rim lighting.

### Multi-View Facing & Paper-Doll Cosmetics
* **Angle Selection Script:** On each frame (or when camera/facing changes), compute the signed angle between the camera forward vector (projected onto XZ) and the character's look vector. Map the result into **8 directional sectors** (or 4 mirrored directions for low-priority critters).
* **Modular Cosmetic Compositing (*AQ3D*-Style):** Layer aligned sprite sheets (`Base Body → Hair → Visor/Helmet → Cloak/Pauldrons → Weapon → Boots`) with a **per-angle Z-order lookup table** (e.g., cloak renders *behind* torso facing south and *in front* facing north). Composite layers onto a cached texture/atlas when equipment changes rather than spawning excessive overlapping quads per NPC.
* **Vehicles (*Drill-Tank*, *Hydro-Sub / Airship*, *Starfighter / Mech*):** Build hero vehicles as **true 3D voxel `.glb` meshes** (from Blockbench) for smooth 360° steering, terrain carving alignment, and dramatic contrast against the sprite cast—or bake **16-angle** sprite turnarounds if pure sprite uniformity is preferred later.
* **Act I "Unseen-Sun" Diffused Ceiling & Godrays:** Keep the actual Sun disc/sky fully occluded behind a multi-layered translucent/emissive cloud-mist ceiling plane (animated scrolling noise shader in pale amber/gold), drive soft warm key illumination from a high angled `DirectionalLight3D`, and layer **volumetric godrays** using `WorldEnvironment` Volumetric Fog + `FogVolume` shafts (paired with lightweight additive/Fresnel godray cone meshes for consistent crisp shafts and smooth frame rates on modest GPUs).

---

## 3. VOXEL WORLD, INSTANCED HUBS & ASSET PIPELINE

### Tooling Breakdown
| Asset Type | Recommended Tooling | Export Format | Godot 4 Target Node / System |
| :--- | :--- | :--- | :--- |
| **Procedural Terrain & Caves (3 vertical layers)** | Zylann's **Godot Voxel Tools (`godot_voxel`)** GDExtension + `FastNoiseLite` | Runtime generated (seed-driven) | `VoxelTerrain` / `VoxelLodTerrain` |
| **Instanced Hub Interiors & Props** | **MagicaVoxel** → Blender (optional cleanup/atlasing) | `.glb` (glTF 2.0) | Authored `.tscn` scenes (`Node3D` + `StaticBody3D`) |
| **Vehicles, Bosses & Rigged Props** | **Blockbench** (native bone rigs & animations) | `.glb` (glTF 2.0) | `Skeleton3D` + `AnimationPlayer` |
| **Multi-View "3D" Character Sprites** | Blockbench / MagicaVoxel turnarounds → batch render *(or pixel art + Laigter normal maps)* | `.png` atlas + `_n.png` normal map | Custom `MultiViewSprite3D` prefab |
| **Organic Environmental Dressing** | **ProtonScatter** (in-engine addon) | Native Godot resources | `ProtonScatter` nodes (mushrooms, rubble, geodes, scrap) |

* **Modular Environmental Accent Packs (Replay Variety):** Keep base city and bridge geometry reusable while tagging prop-socket layers with Seed-driven **Accent Packs** (e.g., *Cyan Mushroom Pack*, *Amethyst Geode Pack*, *Golden Mineral Spire + Seafoam Crystal Pack*, *Copper Steam-Grate Dock Pack*) so replays and side settlements read visually fresh without rebuilding layouts.
* **Time-Period Hub Continuity vs. Random Side Settlements:** Reuse the **main town's core blockout scene** across Acts (`Geode-Hearth` → `New Babel` → `Crater-01`), swapping era materials, minor side-street offsets, and optional **flair shop facade slots** per time period so players recognize "home" transformed across time. Assemble **smaller side towns and villages** (`Spore-Mire`, `Cinder-Shelf`, `Glass-Weir`, and Act II/III equivalents) from a **seed-randomized modular tile/street stitcher** so their layouts feel fresh every time period and loop.
* *Note on Sprytile:* Community development on Blender's Sprytile slowed down; prefer **MagicaVoxel / Blockbench** or Blender's native grid snapping for new pipelines.

---

## 4. RECOMMENDED GODOT 4 ADDONS & ARCHITECTURE

* **Dialogue Manager (by Nathan Hoad):** Lightweight, script-like `.dialogue` syntax that reads cleanly like *Seed-Walker*'s existing screenplays. Stateless runtime (keeps game flags as single source of truth), built-in localization support, and direct GDScript hooks for **Era / Loop 2+ déjà vu branching**, inventory checks, and quest mutations. *(Alternative: **Dialogic 2** if a visual node/timeline editor is preferred later.)*
* **Phantom Camera (by Ramokz):** Cinemachine-style plugin for `Camera3D`. Effortlessly blends from 3rd-person exploration follow-cam → close-up NPC/Flagon dialogue framing → vehicle camera offsets → World Boss reveals using priority weights and smooth tweens.
* **Custom Resource-Driven Inventory & Diablo 1 Loot System:** Avoid rigid off-the-shelf RPG inventory plugins. Model `ItemBase`, `AffixDef`, `ItemInstance`, `DataCube`, and `EraShiftConfig` as **Godot `Resource` classes (`.tres`)** backed by JSON import tables. This maps cleanly to *Seed-Walker*'s unique rules:
  * 16 equipped carryover slots (6 armor + 2 weapons + 8 jewelry) + transmog override layer
  * 12–24 slot Active Backpack + non-nesting Mk. I / II / III Data-Cubes
  * `Prefix + Base + Suffix` loot rolls (`Normal`, `Magic`, `Cursed / Volatile`, `Unique`), `Unidentified` flags, durability, and Era-shifted affix pools
* **Scene Architecture for Always-Instanced Hubs:**
  * Load every Bar, Inn, Store, Appraisal Hall, and Vehicle Bay as a dedicated `.tscn` sub-scene behind doorway/lift/airlock transitions (`SceneTree.change_scene_to_packed()` or background-threaded `ResourceLoader.load_threaded_request()`).
  * Keep a thin **Hub State Manager** singleton (`Autoload`) holding town flavor tags (`biome`, `era`, `loop_count`, `merchant_stock_seed`, `repaired_flags`) so the same archetype scene reskins props, lighting (`WorldEnvironment`), audio buses, and NPC stock cleanly per settlement and Act.
* **Procedural Dungeon Generator (Replayable Within Same Seed):**
  * Instanced **3D voxel room-and-corridor stitcher** (authored voxel room templates from MagicaVoxel + deterministic BSP/graph connectors, stairwells/shafts, secret walls, shrines, and loot chests). Regenerates on every entry independent of the Act III Seed Migration reset.
* **Dual Save System:**
  * **`seed_save.json` (Ephemeral):** Chunk diffs, built structures, placed chests. Wiped after the 60-second Act III escape (with a rare archived structure snapshot tagged for future `Time-Echo Ruin` dungeon spawning).
  * **`meta_save.json` (Persistent):** Loop count, blueprints, transmog archive, 6 equipped slots, Vehicle Core, Active Backpack, and compressed Data-Cubes.
* **Displaced Weather System (Loop 2+ Unlock):** Dormant on Loop 1; activates on `loop_count >= 2` via a lightweight global `WeatherManager` Autoload driving `GPUParticles3D` diagonal rain/mist, wet-floor shader roughness overrides, `WorldEnvironment` humidity fog, puddle ripple decals, and instanced hub vent-rain cues (plus storm-weighted dungeon loot affixes).
* **Adaptive Soundscape (`SoundscapeManager` Autoload):** Uses **Godot 4.3+'s native `AudioStreamSynchronized` + `AudioStreamInteractive`** with a 4-stem bus layout (`Ambience Bed`, `Harmonic Core`, `Rotating Melody A/B/C`, `Intensity & Weather Drift`), doorway low-pass automation for instanced hubs, and tag-based `.ogg` + `SoundscapeProfile` (`.tres`) pools so new tracks and Accent-Pack instruments drop in cleanly across replays. See **`seed_walker_act_i_soundscape_and_audio_plan.md`**.
* **Combat, Chrono-Pause & Unlimited Mastery (`ChronoPauseManager` + `TargetingController`):** Instant toggle between `SOFT_LOCK_AQ3D` (default) and `ACTION_AIM` (optional), `Engine.time_scale` tactical pause/slow with audio low-pass shimmer and Loop 4+ Architect `override_pause()` hook, plus unbounded logarithmic `MasteryProfile` saved permanently in `meta_save.json` so endless replays stay balanced. See **`seed_walker_combat_and_mastery_system.md`**.
* **4-Resource Pools, Cooking & Living Town Scaling (`ResourcePool` + `CookingStation`):** Tracks separated `hp`, `mana`, `stamina`, and `chrono_charge` signals; enforces `WILDS_CAMP` basic cap vs. `TOWN_KITCHEN` full RNG tiers & *"Lock In"* timing cues; persists unlocked recipe knowledge + Culinary Mastery in `meta_save.json` while ingredients, meals, and `CookingPot` gear stay in `seed_save.json` / Active Backpack carryover. See **`seed_walker_healing_cooking_and_rng_scaling.md`**.
* **Expanded Gear Slots, Socketing & 11-Part Body Implants (`EquipmentLoadout` + `SocketContainer`):** Supports 6 Armor + 2 Weapons + 4 Rings (`L1/L2/R1/R2` Hand Polarity & Unique tags) + Amulet + 2 Trinkets + Charm, colorblind-safe socket shapes (`DIAMOND/CIRCLE/HEX/PRISM`), and 11 anatomical implants governed by `Resonance Load`. See **`seed_walker_gap_audit_gear_slots_and_implants.md`**.

---

## 5. PRODUCTION MILESTONES

- [ ] **M0 — Engine & Shader Spike (Week 1–2):** Set up Godot 4 project, configure `godot_voxel` GDExtension, and prove the reusable `MultiViewSprite3D` prefab (Y-billboard + custom normal-map shader + `Shadows Only` proxy capsule + 8-angle camera dot-product swapper).
- [ ] **M1 — Data Schema & Asset Pipeline:** Convert core items, affixes, recipes, Data-Cube rules, and Act I hub matrices from workspace docs into JSON / `.tres` Resources; lock the Blockbench → 8-angle sprite + normal-map export script.
- [ ] **M2 — Playable Act I Vertical Slice:** Cold open Sun-Ore mining → P.I.P. fairy-lantern intro → `Geode-Hearth` exterior → **1 instanced hub** (*The Amber Flagon*) → **1 regenerating procedural dungeon floor** with unidentified Diablo 1–style drops, P.I.P./Orin appraisal, and `Dialogue Manager` + `Phantom Camera` beats.
- [ ] **M3 — Systems Expansion:** Era-Shift single-map toggle (`WorldEnvironment` + material/prop/loot swaps), AQ3D paper-doll transmog compositor, *Drill-Tank* transformation rig, and Data-Cube compression UI.
- [ ] **M4 — Full Act I → III Loop & Seed Migration:** Scale to *New Babel*, *Crater-01*, the remaining instanced hubs, World Bosses, 60-second escape countdown, and Loop 2+ déjà vu flags.

---

## 6. OPEN TECHNICAL DECISIONS

- [ ] Confirm GDScript-only vs. GDScript + C# (.NET build) for procedural dungeon & meshing utilities.
- [ ] Lock sprite bake resolution (e.g., `64×64` vs `96×96` per frame) and whether monsters use 8 directions or 4 mirrored directions.
- [ ] Decide whether hero vehicles render as full 3D voxel `.glb` rigs or 16-angle pre-rendered sprite sheets.
- [ ] Tune dungeon floor depth, cursed-item drop rate, and P.I.P. identification cost before M2.
