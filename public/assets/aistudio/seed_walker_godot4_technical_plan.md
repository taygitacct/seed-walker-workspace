# PROJECT: SEED-WALKER — GODOT 4 PRODUCTION BLUEPRINT v2

> **Build-Slice Override (`BUILD_PROGRESS.md`, Step 0.1):** For the playable Act I vertical slice (`M0–M2`), use **Godot `4.7.2` (standard build)**, **GDScript only** (add C# later only if speed demands it), and an Act I map of **`~5 × 5 km` without origin shifting for now**. Hero starts **grey-box** (testing one full outfit as sprites and as a voxel model). Older `4.3.0.stable .NET`, `12–16 km / 24 km`, and C# references below are retained as historical full-game context until revised.

**Document Type:** Day-1 Buildable Engine Architecture, Streaming Spec, Modular Vehicle System & Data Contracts  
**Locked Engine (Slice Override):** **Godot `4.7.2` (standard build)** *(formerly pinned `4.3.0.stable .NET`)* · **Desktop / Steam-Deck PC-First**  
**Locked Language (Slice Override):** **GDScript only** *(add C# later only if speed demands it)*  
**Locked Visual Direction:** **3D Voxel World (`~5 × 5 km` Act I slice basin; no origin shifting for now) + Grey-box first (test 1 outfit as sprites and voxel model) + Full-Transform 3D Voxel `.glb` Vehicles**  
**Status:** Locked Production Blueprint (Pre-M0 Verified Plan; see `BUILD_PROGRESS.md` for active slice overrides)

---

## 1. LOCKED TECHNICAL DECISIONS SUMMARY

| Pillar | Locked Choice | Why It Wins |
| :--- | :--- | :--- |
| **Engine Pin & Spike 0** | **Pinned Godot `4.3.0.stable .NET`** — **Day 1 Spike 0 proves C# ↔ `godot_voxel` interop** | `godot_voxel`'s docs warn C# support for C++ GDExtensions is not well defined. **Fallback Ladder:** (1) keep voxel calls in GDScript wrapper, (2) thin bridge API, (3) custom engine build. |
| **Language Split** | **GDScript + C# (.NET)** | **GDScript** drives UI, `Dialogue Manager`, `Phantom Camera`, shaders, audio & voxel wrapper if needed; **C#** powers `DungeonGenerator`, `LootRoller`, `ScalingCalculator`, `SpectacleTelemetry`, `SaveManager` (`live_save.json`), and 8-tag dialogue scoring. |
| **`12–16 km` Basin Precision** | **Origin-Shifting (`1 km × 1 km` streaming sectors)** on official Godot `4.3.0.stable .NET` | Preserves sweeping basin scale (`12–16 km` playable core filled with encounters/flavor + `24 km` parallax vista ring) with zero float jitter. |
| **Hero Rendering *(Locked!)*** | **True 3D Voxel Hero + Pixel-Style Shader** | Eliminates ~32,000 sprite frames / ~133 MB per armor set! Matches `.glb` vehicles seamlessly, supports all **16 visible gear slots**, and makes character-creator options cheap. |
| **NPC / Creature Rendering** | **3D Voxel models (recommended for cast) or high-detail `Sprite3D` (`96–128 px`)** | Test 1 full outfit/creature end-to-end before M1; never mix conflicting silhouette styles inside close-ups. |
| **Hero Vehicles** | **True 3D super-high-quality voxel `.glb` rigs** (*Full *Final Fantasy* transformation*) | Hero **becomes** the vehicle (no peeking pilot sprite); handles vertical drilling, diving, banking, 6-DOF zero-G combat, dynamic headlights & **modular Loop 1→6+ upgrades/customization** seamlessly. |

---

## 2. `12–16 KM` PLAYABLE BASIN STREAMING, ORIGIN-SHIFTING & VERTICALITY

### A. Sector Grid & Floating-Origin Manager (`OriginShiftManager.cs`)
* **Sector Size:** `1000 m × 1000 m` (`12 × 12` to `16 × 16` playable basin grid = `144–256` active sectors, framed by a `24 km` distant horizon vista ring — world coordinates stored internally as `Vector3I / double` pair in C# save state!).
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
│   ├── SaveManager.cs          # Atomic live_save.json (monotonic commit_version) + meta_archive.json at Migration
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

### A. PC + Controller / Steam Deck Input Map *(Synced to `Core QoL & Controls`)*
* **Move / Camera:** `WASD` + Mouse **or** Left/Right Analog Sticks (`L3` Sprint toggle, `R3` Cycle Lock; auto-detects active device via `InputRouter.gd`).
* **Combat (`AQ3D` Soft Lock Default):** `LMB / X` Strike · `Hold LMB / Y` Heavy Attack · `RMB / LB` **Block / Parry** · `Z / LT+LB` Off-Hand Pulse · `1–4 / LT+Face` Skills · `X (or 5) / D-Pad Down` Quick Food/Tonic · `Tab / R3` Cycle Lock.
* **Signature Actions:** `Space / Hold A` Jump & Grapple · `Shift / B` Dodge · `Q / RB` **Hearth-Spool Draw** · `F / RT` **Chrono-Pause** · `R / D-Pad Left` **Era-Shift** · `B / D-Pad Right` **Build Mode** · `G / D-Pad Up` **P.I.P. Guide** · `E / A` Interact · `V / Hold Select` **Vehicle Transform** · `L / D-Pad Down (talking)` Dialogue Log · `Backspace / Hold Menu (gate)` Race Restart · `I / C / J / K / M` Menus *(full single-page matrix locked in `seed_walker_core_qol_and_controls_spec.md`)*.

### B. Target Budgets (60 FPS · Mid-Range PC / Steam Deck)
* **Active Character/Prop VRAM:** Keep active sector meshes, textures, and any optional `Sprite3D` sheets `< 512 MB` (3D voxel hero dramatically cuts RAM vs. 133 MB/set 2D sheets!).
* **Draw Calls:** `< 1,800` in wide wilds (`ProtonScatter` multi-mesh instancing + merged sector terrain).
* **Steam Deck Text Readability:** Minimum **`12 px` recommended (`9 px` hard floor)** at `1280 × 800` across HUD and dense paper-doll screens.
* **Audio:** Compressed `.ogg` streaming for `Ambience`/`Music` stems; in-memory `.wav` for combat/Hearth-Spool/bell foley.

### C. Strict Build Cutlines *(Spike 0 → Combat-First M0 → M2 Demo Cutline)*
* **Phase 1 — Playable Act I Vertical Slice *(M0–M2 · Week counts are targets until Spike 0 & M0 clear!)*:**
  * *Spike 0 (Day 1–2):* Pin **Godot `4.3.0.stable .NET`** + verify every addon (`godot_voxel`, `dialogue_manager`, `phantom_camera`, `proton_scatter`) + **prove C# terrain read/write/collision** (or activate GDScript voxel wrapper fallback immediately).
  * *M0 — One Minute of Play + Combat Feel:* `OriginShiftManager` (`1 km` test) + **3D Voxel Hero (pixel-style shader)** + **1 live `Basalt Stalker` enemy** (so combat feel, Block/Parry, and TTK are tested on Day 1!) + `Phantom Camera` wide↔tight blend + **Golden Spectacles** glint prop.
  * *M1:* C# data layer (`ItemBase`, `ScalingCalculator` w/ derived threat, `SaveManager` atomic `live_save.json`, `DialogueContextDeck`, `EconomyConfig`) + **1 Blockbench/MagicaVoxel hero gear swap test** + **1 base `.glb` *Drill-Tank* loaner rig** morph test.
  * *M2:* Pitch-black Cold Open → *Geode-Hearth* exterior (rented room + 2 planters!) + **`The Amber Flagon`** → `2–3 km` wilds strip (*FC-1 Glow-Trail*, *Hobb*, *Basalt Stalkers*, *Geode-Beetle*, **2-minute loaner Drill-Tank beat**) → **Training Vault (`G-0` / nearby `G-A` Floor 1)** w/ `Dialogue Manager` Three-Voice UI, **Hearth-Spool**, free 50% patch, and *Snag-Jaw*.
  * **Blind Playtest + Demo Cutline:** After M2, run a **5-player blind playtest** (players who never read the bible). Public demo ends cleanly on the **first full vehicle transformation**.
* **Phase 2 — Full Act I Alpha:** Full **`12–16 km` playable basin** (framed by `24 km` vistas), `-120 m → +220 m` vertical strata, all 4 side towns (*Spore-Mire, Cinder-Shelf, Glass-Weir, Silt-Cross*), 7 camps, 7 holds, `G-0/G-A/G-B/G-C`, 2 world bosses, Act I Build Mode (`10–15` blocks), and the *Core-Wyrm / Drill-Tank* climax.
* **Phase 3 — Acts II–III, Loops 2–6+, *White Atrium* & *Anchor Terrace*:** *Held until the first playable minute feels genuinely great.*
*
