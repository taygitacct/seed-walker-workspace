# PROJECT: SEED-WALKER — GODOT 4 PRODUCTION BLUEPRINT v2

**Document Type:** Day-1 Buildable Engine Architecture, Streaming Spec, Modular Vehicle System & Data Contracts  
**Locked Engine:** **Godot 4.3+ (.NET Build — Standard Official Release)** · **Desktop / Steam-Deck PC-First**  
**Locked Language Split:** **GDScript + C# (.NET)**  
**Locked Visual Direction:** **Hybrid 2.5D** — 3D Voxel Environments (`24 km × 24 km`, `-120 m → +220 m` Verticality) + High-Detail Normal-Mapped Sprites + Full-Transform 3D Voxel `.glb` Vehicles  
**Status:** Locked Production Blueprint (Pre-Production Complete)

---

## 1. LOCKED TECHNICAL DECISIONS SUMMARY

| Pillar | Locked Choice | Why It Wins |
| :--- | :--- | :--- |
| **Language Split** | **GDScript + C# (.NET)** | **GDScript** drives UI, `Dialogue Manager`, `Phantom Camera`, shaders, audio & rapid scene wiring; **C#** powers `24 km` sector/voxel orchestration, procedural dungeon BSP/graph generation, loot/affix rolling, *Wax & Wane* scaling, `SpectacleTelemetry`, and 8-tag dialogue scoring. |
| **`24 km` Precision** | **Origin-Shifting (`1 km × 1 km` streaming sectors)** on official Godot 4 .NET | Eliminates both CPU *and* GPU 32-bit float jitter at `12–24 km` with zero custom engine recompilation—keeps `godot_voxel` and all GDExtensions 100% plug-and-play. |
| **Sprite Detail** | **High-Detail (`96×96`–`128×128` cast/hero · `128×128`–`192×192`+ bosses)** | Guarantees **expressive faces, eyebrows, hands, and fingers** in tight town/instance POVs and close-up acting beats. |
| **Facing Angles** | **Tiered: 4 mirrored (dungeon/instanced trash) · 8 full (everything else)** | Cuts dungeon fodder art cost in half while giving **Hero, NPCs, ALL wilds benigns & malevolents, elites, mini-bosses, dungeon bosses, and world bosses** full 8-angle presence. |
| **Hero Vehicles** | **True 3D super-high-quality voxel `.glb` rigs** (*Full *Final Fantasy* transformation*) | Hero **becomes** the vehicle (no peeking pilot sprite); handles vertical drilling, diving, banking, 6-DOF zero-G combat, dynamic headlights & **modular Loop 1→6+ upgrades/customization** seamlessly. |

---

## 2. `24 KM × 24 KM` STREAMING, ORIGIN-SHIFTING & VERTICALITY

### A. Sector Grid & Floating-Origin Manager (`OriginShiftManager.cs`)
* **Sector Size:** `1000 m × 1000 m` (`24 × 24` active basin grid = `576` logical sectors, indexed as `(int sx, int sz)` — world coordinates stored internally as `Vector3I / double` pair in C# save state!).
* **Shifting Rule:** Whenever the player crosses `±500 m` from Godot's scene origin `(0, 0, 0)`, shift all loaded dynamic world root nodes (`VoxelTerrainRoot`, `ActorRoot`, `VfxRoot`, `WayLanternRoot`) by the inverse integer delta so the active sector stays inside **`[-500 m, +500 m]`**.
  * *Why integer sector offsets?* Clean bit-exact shifts prevent cumulative drift across multi-hour sessions and endless Loops.
* **Streaming Ring Tiers:**
  * **Active Ring (`3×3` sectors around player):** Full `VoxelLodTerrain` collision, AI, `ProtonScatter` dressing, animated foliage, `8-dir` normal-mapped `Sprite3D`, dynamic lights.
  * **Mid-Vista Ring (`5×5` sectors):** Low-LOD voxel mesh shell, simplified landmark silhouettes (*Silt-Cross* arches, camp lantern glow beacons, gate halos), no trash AI.
  * **Far Parallax Horizon Ring (`~45 km`):** Baked lightweight `.glb` distant aqueducts, chasm rims, waterfalls & scrolling *"The Quilt"* diffused cloud ceiling — anchored gently in camera space to preserve breathtaking scale at low GPU cost.

### B. Verticality Architecture (`-120 m` to `+220 m`)
* **Multi-Tier Navigation:** Standard `NavigationRegion3D` meshes cover main terraces; **Grapple-Line anchors**, wooden ladders, jump vents, and carved voxel stairs bridge vertical jumps cleanly.
* **Safe Fall-Cushion Rule:** `P.I.P.` triggers an automatic micro-thrust **wind-cushion** past safe fall heights (`> 14 m`), converting lethal drop frustration into snappy dust-puff landings so players *always* feel eager to climb and drop into ravines.
* **Multi-Level Procedural Dungeons:** Room-and-corridor stitcher includes **vertical connector prefabs** (*shaft ladders/lifts* in `G-A`, *flooded step-wells* in `G-B`, *stacked titanium catwalks* in `G-C`) so dungeons echo the overworld's vertical thrill.

---

## 3. HYBRID 2.5D HIGH-DETAIL SPRITE & SHADER PIPELINE

### Core `Sprite3D` / `AnimatedSprite3D` Rules
* **Billboard Mode:** **Y-Billboard** with custom **Spatial Shader** (`render_mode cull_disabled, depth_prepass_alpha;`) computing camera-facing XZ basis plus `NORMAL_MAP = texture(normal_map, UV).rgb;` (OpenGL green-up, **Lossless** import!).
* **Texture Filter & Alpha:** `Nearest` filtering for crisp pixel reads; **`Scissor` / `Opaque Pre-Pass`** (never soft blend on opaque bodies) so sprites sort cleanly behind tavern tables, bridges, and railings.
* **Shadow Fix:** Disable `cast_shadow` on the visible `Sprite3D`; attach a hidden simplified capsule/plane child set to **`SHADOW_CASTING_SETTING_SHADOWS_ONLY`** so silhouettes cast grounded shadows with zero self-shadow smear.

### Resolution, Facing & Naming Matrix
| Asset Tier | Target Frame Size | Facing Angles | Modular Layering |
| :--- | :--- | :--- | :--- |
| **Hero & Core Soul-Threads** *(Bram, Saffron, Orin, Vex, Maren, etc.)* | **`128×128`** *(optional `256×256` close-up facial rig / dialogue bust)* | **8 full directions** | Full *AQ3D*-style cached atlas (`Base → Hair → Visor → Vest/Sash → Weapon → Boots`) with per-angle Z-order LUT |
| **Secondary Town & Camp NPCs** | **`96×96`** | **8 full directions** | Base + Accent Tint / Prop overlay |
| **Wilds Benign & Malevolent Creatures** | **`96×96` – `128×128`** | **8 full directions** | Palette swap shader for **Era-Shift / Weather** mutations |
| **Elites & Named Mini-Bosses** | **`128×128` – `160×160`** | **8 full directions** | Affix aura / chalk-mark decals (`Survey-Tagged`, `Over-Indexed`) |
| **Dungeon & World Bosses** | **`192×192`+ *(or hybrid 3D `.glb` + FX)*** | **8 full directions** *(multi-part `.glb` allowed for *Core-Wyrm* / *Old Lantern-Back*)* | Weak-point emissive mask + Loop 4+ wireframe overlay |
| **Dungeon / Instanced Trash Mobs** | **`96×96`** | **4 mirrored directions** *(saves ~50% art time!)* | Palette swap + simple telegraph ring |

* **File Naming Convention:** `chr_<id>_<anim>_<dir>_<frame>.png` + `_n.png` normal map (e.g., `chr_maren_idle_se_00.png`, `chr_maren_idle_se_00_n.png`).
* **Export Workflow:** MagicaVoxel / Blockbench turntable rig → automated orthographic batch-render script → SpriteSheet Packer (albedo + OpenGL normal + optional emissive mask packed identically) → imported via Godot `.tres` `MultiViewSpriteSheet`.

---

## 4. FULL-TRANSFORMATION VEHICLES & MULTI-LOOP CUSTOMIZATION

In the spirit of early *Final Fantasy*, **the Hero completely transforms into the vehicle**—no peeking pilot sprite needed—using **ultra-detailed 3D voxel `.glb` rigs** shaded with stepped-voxel PBR + subtle amber/cyan rim parity so they sit seamlessly beside the cast.

### A. Modular Hardpoint Slots (All Vehicles Share `VehicleLoadout.tres`)
| Hardpoint Slot | Functional Effect | Visual Swap on `.glb` Rig |
| :--- | :--- | :--- |
| **1. Hull / Chassis** | Armor, vertical ramp grip / hull pressure / zero-G turn poise | Geometry plates (*Basalt → Cinder Alloy → Titanium → Orbital White*) |
| **2. Primary Rig Tool** | Boring power / torpedo arc / twin-plasma fire rate | Spinning *Sun-Ore* drill → *Phase-Drill* / hydro cannons / twin blasters |
| **3. Propulsion** | Basin cruise (`m/s`), climb torque, nitro/boost burst | Heavy iron treads → piston treads / hydro-jets / tri-circle plasma boosters |
| **4. Core / Energy Coil** | Fuel efficiency, **Chrono** sync, *Era-Shift* surge | Exposed glowing amber/cyan/prism core ribs along rear hull |
| **5. Utility / Weather Rig** | Headlight throw, *Displaced Weather* wipers/stabilizers, scanner ping | Twin brass lamps, rain-deflector fins, roof *Survey* dish |
| **6. Cosmetic Finish & VFX** | *Zero stat cheese* — pure replay prestige! | Era paints, decals, trail sparks, *tri-circle* halo rings |

### B. Loop-Gated Evolution (Grows Every Playthrough)
* **Loop 1:** Base **Drill-Tank** (Act I) → *Cinder-Shelf* **`SUB-LEVEL B` Titanium Nosecone** → **Hydro-Sub / Airship** (Act II) → **Starfighter** (Act III).
* **Loop 2+:** Unlocks **Displaced Weather** chassis mods (mud-traction treads, storm-piercing amber-blue beams, rain-deflector cowls) + **Era-Shift** hull accents.
* **Loop 3+:** Unlocks **Bay Display Pedestals** (*Anchor Terrace* / *Trestle Pit*), **Tri-Circle Stabilizer Rings**, and persistent **Vehicle Finish Archive** (survives Seed Migration!).
* **Loop 4–6+ (*Unbound*):** Unlocks **Sovereign Wireframe Drills**, cross-era fused hulls, prismatic voxel dash afterimages, and *Corrected* boss-duel counter-rigs.
* **Balance Rule:** Vehicle stats follow the exact same **sub-linear *Wax & Wane* scaling** as on-foot gear so upgrades feel thrilling without trivializing *Core-Wyrm*, *Leviathan-09*, or *Echo-Vex*.

---

## 5. ADAPTIVE `PHANTOM CAMERA` PRESETS

Smooth cubic tweens blend framing cleanly as players move between monumental wilds and expressive sprite-focused towns:

| Preset Name | Target Distance | FOV | Pitch | Trigger / Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **`CAM_WILDS_WIDE`** | `24–32 m` *(scales to `42 m` near World Bosses!)* | `58°` | `-20°` | Open `24 km` basin — frames waterfalls, cliffs, weather fronts & horizon landmarks |
| **`CAM_TOWN_TIGHT`** | `9–12 m` | `42°` | `-16°` | *Geode-Hearth*, *Silt-Cross* & side towns — showcases faces, fingers, cosmetics & props |
| **`CAM_INSTANCE_COZY`** | `6.5–8.5 m` | `38°` | `-14°` | *Amber Flagon*, *Inn*, *Parlor*, *Armory* — warm intimacy & Hearth-Spool close-ups |
| **`CAM_DIALOGUE_ACTING`** | `3.2–4.2 m` *(over-shoulder)* | `32°` | `-6°` | Expressive eyebrows/hand gestures during key screenplay & *Watcher* beats |
| **`CAM_VERTICAL_CLIMB`** | `16–20 m` *(looks slightly up/down)* | `52°` | `-8° → -34°` | Grapple lines, cliff climbs, *Old Lantern-Back* ascent & vertical dungeon shafts |
| **`CAM_VEHICLE_CRUISE`** | `14–22 m` *(dynamic boost pull-back)* | `55°–68°` | `-18°` | *Drill-Tank*, *Hydro-Sub*, *Airship*, *Starfighter* speed & silhouette |

---

## 6. PROJECT STRUCTURE (`res://`) & AUTOLOAD BOOT ORDER

```text
res://
├── addons/                     # godot_voxel, dialogue_manager, phantom_camera, proton_scatter
├── autoload/                   # Exact boot order below!
│   ├── SaveManager.cs          # meta_save.json + seed_save.json atomic writes
│   ├── SeedManager.cs          # Deterministic RNG + OriginShiftManager (1 km sectors)
│   ├── DayCycleManager.gd      # 24-min Unseen-Sun rhythm + weir tide signal
│   ├── WeatherManager.gd       # Loop 2+ Displaced Weather (GPUParticles3D + shaders)
│   ├── SoundscapeManager.gd    # 5-stem AudioStreamSynchronized + doorway low-pass
│   ├── ChronoPauseManager.gd   # Engine.time_scale + queue buffer + Architect override
│   ├── HubStateManager.cs      # Town flavor tags, vendor stocks, Echo continuity
│   ├── DialogueBridge.cs       # Scores 8-tag Context Deck + calls Dialogue Manager
│   └── InputRouter.gd          # Seamless Keyboard/Mouse <-> Controller/Steam Deck
├── core/                       # C# engines: DungeonGenerator, LootRoller, ScalingCalculator
├── data/                       # JSON source tables imported into .tres Resources
├── dialogue/                   # .dialogue scripts (main scenes, side towns, barks)
├── resources/                  # .tres schemas (items, affixes, residents, telemetry, vehicles)
├── scenes/
│   ├── actors/                 # MultiViewSprite3D base, Player, NPC, Bestiary, Bosses
│   ├── vehicles/               # Modular .glb Drill-Tank, Hydro-Sub, Airship, Starfighter
│   ├── hubs/                   # Geode-Hearth, 4 Side Towns, 5 Instanced Hub templates
│   ├── world/                  # Streaming sector shell, Way-Lanterns, SpectacleGlintProp
│   └── ui/                     # ThreeVoicePresenter, Hearth-Spool HUD, Inventory, Gate Console
├── shaders/                    # y_billboard_normal.gdshader, quilt_ceiling.gdshader, voxel_rim.gdshader
└── assets/                     # sprites/ (albedo + _n), voxels/ (.glb), audio/ (.ogg stems)
```

---

## 7. DAY-1 DATA SCHEMAS (C# / `.TRES` CONTRACTS)

* **`ItemBase.tres` / `ItemInstance`:** `{ id, slot (16 equipped + 11 implants), base_family, era_tag, rarity (NORMAL|MAGIC|CURSED|UNIQUE|SOVEREIGN), prefix_id, suffix_id, identified: bool, durability (0–100, never deletes), sockets: Array[SocketDef], transmog_id, era_shift_flags }`
* **`ResidentProfile.tres`:** `{ npc_id, soul_thread_id, home_town, act_variants[3], marker_tag, portrait_sheet, greeting_deck_id, cross_npc_refs[] }`
* **`DialogueContextDeck.cs` (8-Tag Scorer):** Scores authored `.dialogue` barks against `{ loop_stage, era_state, weather_id, player_tags[], recent_beat, affinity, cross_npc_flags[], world_milestones[] }` with a ring-buffer cooldown so lines feel organically "AI-alive" 100% offline.
* **`SpectacleTelemetry.cs` (`meta_save.json`):** `{ loop_count, architect_stage, clues_found, golden_glints_seen, weapon_usage_counts, chrono_pause_ratio, spool_draw_rate, preferred_era, mastery_composite, defied_architect }`
* **`ScalingCalculator.cs` (*Wax & Wane* Wave):** `GetEnemyThreat(loop, zoneTier, playerTier, rankType)` + `GetArchitectAdaptation(SpectacleTelemetry)` — returns exact overpower plateau bands for normal mobs (`1.45×–2.20×`) vs. tight boss/Vail bands (`0.85×–1.18×`).
* **`EconomyConfig.tres` (*Sun-Marks*):** `{ income_mult_fn, luxury_mult_fn, flat_basic_ids[], free_patch_cap = 0.50, death_sm_loss_pct = 0.15, min_wallet_floor = 40 }`
* **`VehicleLoadout.tres`:** `{ active_form, hull_id, tool_id, propulsion_id, core_id, utility_id, finish_id, unlocked_loop_mods[] }`
* **`DungeonGateConfig.tres`:** `{ gate_id, tileset_id, tier (Survey|Delve|Abyssal|Apex), depth (2..5+), weather_mod, era_state, seed_override }`
* **`SoundscapeProfile.tres`:** `{ zone, era, accent_pack, loop_min, weather_tag, stem_role (AMBIENCE|HARMONIC|MELODY_ABC|INTENSITY), stream_path }`

---

## 8. INPUT PARITY, PERFORMANCE BUDGET & VERTICAL SLICE CUTLINE

### A. PC + Controller / Steam Deck Input Map
* **Move / Camera:** `WASD` + Mouse **or** Left/Right Analog Sticks (auto-detects active device via `InputRouter.gd` and swaps glyph prompts instantaneously).
* **Combat (`AQ3D` Soft Lock Default):** `LMB / X` Strike · `1–4 / Face+Shoulder` Skills · `Tab / R3` Cycle Lock · `Toggle Action Aim` in quick radial/settings.
* **Signature Actions:** `Space / A` Jump & Grapple · `Shift / B` Dodge · `Q / LB` **Hearth-Spool Draw** · `F / RB` **Chrono-Pause** · `R / D-Pad Left` **Era-Shift** · `G / D-Pad Up` **P.I.P. Guide** · `E / Y` Interact / *Sit-Chat-Share* · `V / Hold Select` **Vehicle Transform** · `L / D-Pad Down` Dialogue Log · `I / C / J / K / M` Menus *(full table locked in `seed_walker_core_qol_and_controls_spec.md`)*.

### B. Target Budgets (60 FPS · Mid-Range PC / Steam Deck)
* **Active Sprite Atlas VRAM:** Keep town/active sector atlases `< 512 MB` (stream/evict unloaded side-town `128×128` sheets asynchronously on sector exit).
* **Draw Calls:** `< 1,800` in wide wilds (`ProtonScatter` multi-mesh instancing + merged sector terrain).
* **Audio:** Compressed `.ogg` streaming for `Ambience`/`Music` stems; in-memory `.wav` for combat/Hearth-Spool/bell foley.

### C. Strict Build Cutlines (Prevent Scope Burn)
* **Phase 1 — Playable Act I Vertical Slice *(M0–M2 · Ship This First!)*:**
  * *M0 (Weeks 1–2):* Official Godot 4 .NET + `godot_voxel` + **`OriginShiftManager` (1 km test)** + `MultiViewSprite3D` (`y_billboard_normal` + `Shadows Only` proxy) + `Phantom Camera` wide↔tight blend + **Golden Spectacles** glint prop.
  * *M1 (Weeks 3–4):* C# data layer (`ItemBase`, `ScalingCalculator`, `DialogueContextDeck`, `EconomyConfig`) + **1 Blockbench → 8-dir `128×128` atlas export script** + **1 base `.glb` *Drill-Tank* rig** morph test.
  * *M2 (Weeks 5–8):* Pitch-black Cold Open → *Geode-Hearth* exterior + **`The Amber Flagon`** instance → `1 km` wilds strip (*FC-1 Glow-Trail*, *Hobb*, *Basalt Stalkers*, *Geode-Beetle*) → **`G-A` Floor 1** w/ `Dialogue Manager` Three-Voice UI, **Hearth-Spool**, free 50% patch, and 1 mini-boss (*Snag-Jaw*).
* **Phase 2 — Full Act I Alpha:** Full `24 km × 24 km` grid, `-120 m → +220 m` vertical strata, all 4 side towns (*Spore-Mire, Cinder-Shelf, Glass-Weir, Silt-Cross*), 7 camps, 7 holds, `G-A/G-B/G-C`, 2 world bosses, and the *Core-Wyrm / Drill-Tank* climax.
* **Phase 3 — Acts II–III, Loops 2–6+, *White Atrium* & Future Housing/Pets.**
