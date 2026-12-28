# PROJECT: SEED-WALKER — MASTER SPECIFICATION DOCUMENT

**Working Title:** *Seed-Walker*  
**Format:** Multi-Hour "Movie-Game" Script & Rogue-Lite Voxel Sandbox  
**Genre:** Reality/Fiction • Sci-Fi/Fantasy • Action-Adventure Sandbox  
**Core Loop:** Underworld (Act I) → Overworld (Act II) → Moon (Act III) → **Seed Migration (Reset with Active Inventory Only)**

---

## 1. EXECUTIVE SUMMARY & DESIGN CONCEPT

*Seed-Walker* is a cinematic, multi-hour sandbox RPG designed to feel like a playable animated movie—blending the seeded exploration of *Minecraft*, the deep crafting and upgrade trees of *Terraria*, the expressive visible cosmetics of *AQ3D*, and the meta-narrative heart of *Free Guy* and *Ready Player One*.

### Core Pillars
* **Solo Hero + Expressive AI Companion (*P.I.P.*):** The player journeys solo alongside **P.I.P. (Personal Index Pod)**—an earnest, sweet-natured, slightly flustered helper with his own warm verbal tics (*"Oh, pebbles and gears!"*, *"Oh biscuits!"*, *"Well gosh!"*). Happy to help, politely shrugging off *Vex*'s cynical jabs, armed with terrible rock puns and gentle pick-me-ups, and growing from a nervous little fairy-lantern into a deeply self-aware, fiercely loyal friend who eventually stands up to **Calder Vail** himself.
* **Who the Hero/Heroine Is (*Free Guy* × *Ready Player One*):** No royal bloodline or prophecy—just an **ordinary, unscheduled sleeper (*"The Unlisted Boot"*)** accidentally woken early by a lonely **P.I.P.** They chase vertical shortcuts, hidden keys, **Vail's** tri-circle clues, and **GEAR!** out of pure joy of discovery (*Ready Player One*)—while genuinely falling in love with the towns and residents (*Free Guy*). Each **finished Seed** saves real lived warmth into the **Seed Engine** so humanity won't wake inside a sterile museum loop, completing the **4-Way Mirror**: **Vail** fears loss and *freezes* the world · **Vex** fears loss and *hoards* it · **P.I.P.** *cares anyway* · **The Seed-Walker** *packs light and carries proof of everyone forward*. *(**Canon Tag — First Playthrough Only:** The protagonist—named **Gamer** in the companion novel—experiences **3 brief somatic memory flashes**, one per Act, exclusively during **Loop 1** to hint at the real world before waking inside the pod; suppressed on Loop 2+.)*
* **The Great Compression (World Lore):** Humanity escaped a dying universe by building the **Seed Engine** on the Moon, compressing history, myths, and sci-fi tech into a three-layered regenerating voxel simulation.
* **Time Travel = Gear Progression:** Rather than a confusing branching timeline, **Era-Shift Gear** lets the player toggle existing towns, dungeons, and World Bosses between **Past (Fantasy)**, **Present (Reality-Fiction)**, and **Future (Sci-Fi)** states on the same seeded map coordinates.
* **"Be the Vehicle" Transformation:** Inspired by classic *Final Fantasy*, the player **merges with their rig** to become the vehicle (*Drill-Tank* → *Hydro-Sub / Airship* → *Starfighter / Rocket Mech*).
* **The Seed Migration (Rogue-Lite Reset):** Clearing Act III on the Moon triggers a **60-second escape countdown**. Saved storage chests and bases are wiped; the player drops into a brand-new Seed carrying **only their Equipped Gear, Vehicle Core, and Active Backpack (plus compressed Data-Cubes)**.

---

## 2. ART DIRECTION & VISUAL STANDARDS

* **Hybrid 2.5D Presentation (Locked):** Combines **3D voxel environments & instanced hubs** (chunk-streamed terrain, authored interiors, dynamic lighting, shadows, and depth of field) with **multi-view billboarded "3D" sprites** (8-direction lit pixel sheets with normal maps for characters, NPCs, and monsters—achieving expressive faces, hands, and flowing hair without rigging dozens of skeletal 3D characters).
* **Modular Cosmetic Visibility (*AQ3D*-Style):** Every upgraded visor, sash, vest, pauldron, boot, and weapon visibly renders via layered, angle-sorted **paper-doll sprite sheets** (baked from Blockbench/MagicaVoxel turnarounds or pixel art + normal maps). Transmogs can be permanently archived via the **Collector Soul-Thread** (`Lady Vespera` → `Vespera Lux` → `The Archon of Style`).
* **Lightweight Wardrobe & Displaced Weather Mood:** Avoid heavy winter coats, bulky cloaks, and thick plate silhouettes. Cast outfits favor **breathable, warm-weather layering** (sleeveless tunics, rolled-sleeve shirts, light vests, cropped trousers, thin rain-wraps, woven sun hats, sandals/light boots) to match *Seed-Walker*'s signature **time-misplaced tropical weather without the tropical setting**—sweltering humidity, steam squalls, and sudden monsoons sweeping through stone caverns, neon cities, and craters (no palm trees or beaches).
* **Biome & Lighting Progression:**
  * **Act I (Underworld):** Lit as if by daylight with **no visible Sun**—dense drifting cloud/mist layers obscure the cavern ceiling, passing diffused warm pale-gold light and sweeping **volumetric godrays** across amethyst geodes, wet stone, and amber **Sun-Crystals**.
  * **Act II (Overworld):** Vibrant sunset & neon-cyan rain, modern skyscrapers colliding with floating medieval keeps, and flooded highways.
  * **Act III (Moon):** Stark silver starlight, matte-white and brushed-gold orbital plating, crimson glitch-static, and zero-G liquid-crystal basins.
* **Echoed Main Hub vs. Randomized Side Settlements:** As the player advances forward through time (`Act I Underworld` → `Act II Overworld` → `Act III Moon`), the **main town** preserves the same recognizable core layout (grand entry bridge/approach, central plaza, forge/vehicle bay lane, Flagon & Inn corner), evolving with subtle side-street shifts, upgraded materials, and new era-specific flair shops per time period. By contrast, **smaller side towns, districts, and villages** generate with much higher layout randomization per time period and loop so every discovery feels fresh.
* **Expansive Scale & Modular Accent Packs:** Exterior hubs, wilds routes, and dungeon approaches push horizons wide (deep terraced canyon vistas, distant aqueducts, waterfalls, and generous staging plazas) while swapping Seed-driven **Environmental Accent Packs** (*cyan mushrooms, amethyst geodes, golden mineral spires & seafoam crystals, copper steam grates*) across reusable skeletons for replay variety.
* **Dynamic View Scaling Rule:** The camera pulls back cleanly across the **`24 km` outer wilds** to frame huge horizons, weather fronts, and roaming world bosses—then **glides smoothly into a tighter, closer POV inside towns and instanced hubs** to showcase the articulated pixel sprites, expressions, cosmetics, and props.
* **Verticality Level-Design Pillar (Acts I–III):** Every biome, hub, and dungeon is built with **dramatic stacked elevation** so players constantly spot something higher or lower they want to reach—*Act I* canyon shelves, hanging bridges, deep coolant ravines & climbing *Old Lantern-Back*; *Act II* rooftop sky-gardens, under-bridges & flooded ocean trenches; *Act III* multi-ring zero-G orbital decks & the soaring *Seed Engine* monolith. Every vantage rewards curiosity with grapple anchors, voxel-carved shortcuts, hidden chests, rare ore seams, or quiet **Golden Spectacles** sightings overhead.

---

## 3. SCRIPT & THREE-ACT SYNOPSIS

### Act I: The Underworld (*The Foundation Layer — Fantasy*)
* **Setting:** Main hub **Geode-Hearth** inside a vast **`24 km × 24 km`** subterranean basin, featuring **4 randomized side towns** with constant residents (**Spore-Mire**, **Cinder-Shelf**, **Glass-Weir**, and **Silt-Cross**), **7 friendly frontier camps**, and **7 enemy holds** clustered densely around `G-A/G-B/G-C`. See **`seed_walker_act_i_frontier_towns_camps_and_holds.md`**.
* **Plot Beat:** The Hero awakens in pitch darkness, mines their first block of **Sun-Ore**, and meets **P.I.P.** (disguised as a fairy-lantern). Exploring the caverns, they upgrade gear with **Bram**, eat stat-buffing stews from **Saffron**, and discover unnatural tech leaking into the fantasy world (coolant pipes, a titanium bulkhead labeled `SECTOR 01 — SUB-LEVEL B`, and a pulsing harbor buoy).
* **Climax:** Racing **Vex the Delver** into the Bedrock Sanctum, the Hero fuses with the Earth-Core to become the **Drill-Tank**, defeats the **Core-Wyrm**, and bores straight up through the cavern ceiling toward the surface.

### Act II: The Overworld (*The Culture Layer — Reality & Fiction*)
* **Setting:** Metropolis hub **New Babel** plus side districts **The Canopy-Roofs**, **The Under-Bridge**, and **The Drowned Turnpike**.
* **Plot Beat:** Bursting through downtown asphalt, **P.I.P.** drops its fairy disguise to become a sleek HUD drone. The Hero meets the Overworld echoes of Act I's cast—**Bridget "Sparks" Vance**, **Safira Chen**, **Professor O. Rinn**, **Dr. Maya Moss**, **Kade "Torque" Vance**, and **Captain Tobias**—connecting clues that the Underworld and Overworld share the same vertical infrastructure (`SECTOR 01 — SUB-LEVEL A`).
* **Climax:** Challenging **Capt. Vex** at the docks, the Hero transforms into the **Hydro-Sub** to defeat the **Leviathan-09 World Boss**, salvages the **Strato-Core**, unlocks **Airship / Jet Mode**, and blasts into orbit toward the Moon.

### Act III: The Moon (*The Hardware Layer — Sci-Fi*)
* **Setting:** Lunar outpost **Crater-01** plus side sectors **The Hydro-Dome**, **Launch-Deck Zero**, and **The Sea of Static**.
* **Plot Beat:** Arriving at the literal server-bunker holding the **Seed Engine**, the Hero reunites with the final AI/Sci-Fi counterparts (**UNIT-88 "B.R.A.M."**, **The Curator**, **Archivist Zero**, **M.Y.R.A.-04**, **Commander K. Vance**, and **Nav-Bot T0-B1**), completing the `SECTOR 01 — ORBITAL CAP` column and the 4-note melody mystery.
* **Climax:** Transforming into the **Starfighter / Rocket Mech**, the Hero fights **Echo-Vex**—a tragic, glitching version of Vex who refused to reset in a previous Loop. As the Seed Engine formats, **P.I.P.** reveals it is a fragment of the original **Architect**. After the **60-second Active Inventory packing sequence**, the Hero steps through the Time-Gate into **Seed #002**.
* **Loop 3+ Secret Ending:** Unlocking the **tri-circle doors** in Geode-Hearth, New Babel, and Crater-01 simultaneously opens the Architect's Observation Deck, letting the player pilot the Seed Engine into real deep space.
* **Overarching Antagonist — Calder Vail (*The Architect*):** Hidden-hand mastermind whose **trademark glowing Golden Spectacles** appear subtly across every Era as an unexplained cross-era monitoring relay—logging player habits (`SpectacleTelemetry`) so his final duel scales personally to your journey. All enemies follow a **Wax & Wane** wave (rewarding overpower plateaus on normal mobs between challenging climbs). Escalates from invisible chalk marks & lens glints (Loop 1) → margin notes & weather errors (Loop 2) → silhouette & voice (Loop 3) → direct dungeon/weather interference (Loop 4–5) → face-to-face reveal inside **The White Atrium** (Loop 6+), unlocking the **Unbound Tier** (*Sovereign* prismatic-gold gear, *Loom-Weave* crafting, multi-era spliced Trials, *Mk. IV Prism-Cube*, and glowing halo/wireframe sprite sets). See **`seed_walker_architect_villain_and_unbound_tier.md`**.
* **Secret Mastermind — The Countess (`Loop 10+` Post-Credits Trigger):** After **10 completed playthroughs (`Loop 10+` — 4 loops beyond `Loop 6+` *Unbound*)**, clearing *The White Atrium* plays a post-credits cut resolving the **`…E4`** deep-space echo and awakening **The Countess**, the sovereign power quietly running Calder Vail the whole time. Styled with gothic aristocratic poise (wide-brimmed hat, high-collared midnight-velvet gown, porcelain composure, crimson/gold radiance), **short stature**, and bold curvy anime-inspired proportions, her awakening makes time itself shudder and ends on: **`The Countess has woken.`** See Section 9 of **`seed_walker_architect_villain_and_unbound_tier.md`**.

---

## 4. TECHNICAL & GAMEPLAY SYSTEMS SPEC

### A. Active Inventory & Data-Cube Carryover Rules
* **Automatic Carryover (0 Slot Cost):** **16 Equipped Gear Slots** (6 Armor + 2 Weapons + 8 Jewelry: 4 rings, amulet, 2 trinkets, charm — plus active Transmog look), **11 installed Body Implants** (*Resonance Load* rules), highest Vehicle Core (auto-scales to Drill-Tank underground until surface fuel is reached), and P.I.P. Core Memory (blueprints, learned recipes & Loop count). See **`seed_walker_gap_audit_gear_slots_and_implants.md`**.
* **Split Bag & Carryover Grid:** **`36`-slot Field Bag** during active play; **`12 Base Slots`** (upgradeable to **`24 Slots`** via *Subspace Straps* from the Engineer lineage) applies **only to the Migration Pack** at the Act III finale. Stacks cap at **`999` raw materials / `99` food & consumables / `1` gear**.
* **Data-Cubes (Item Compression):**
  * *Mk. I Brass Cube (Act I):* Holds 16 stacks of raw materials (requires Bram's anvil to decompress).
  * *Mk. II Alloy Cube (Act II):* Holds 12 items of any type (no nesting).
  * *Mk. III Quantum Cube (Act III):* Holds 6 end-game relics/cosmetics OR 1 full Blueprint Structure.
* **Locked Bank Rule:** Old base structures and chests are wiped on migration, with a rare chance to respawn in future Seeds as a glitched **Time-Echo Ruin** dungeon.

### B. Era-Shift Gear & Food Mechanics
* **Era-Shift Gear:** Items like the *Chrono-Lantern*, *Flicker-Goggles*, *Temporal Wrench-Blade*, *Flux-Sash*, and *Lunar Chrono-Core* spend **Chrono-Charge** to toggle local map areas between Past, Present, and Future loot tables.
* **Food & Stat Buffs:** Era-themed meals (*Glow-Cap Stew*, *Neon-Ramen*, *Overclock Espresso*, *Starlight Ration*, *Compressed Feast Cube*) grant active buffs to mining speed, vehicle armor, swim/air boost, Era-Shift cooldown, and glitch-static resistance.

### C. Procedural Dungeons & Diablo 1–Style Itemization
* **On-the-Spot Procedural Generation (Replayable Per Run):** All dungeon instances are generated on the fly with fresh room-and-corridor layouts, stairwells/shafts, secret walls, shrines, traps, chests, and monster packs every time the player enters—making dungeons endlessly replayable within the **same Seed run-through** (independent of the Act III Seed Migration reset).
* **Diablo 1–Style Itemization:** Alongside crafted baseline gear, dungeon drops roll wide variation using **Prefix + Base Item + Suffix** construction across four tiers: *Normal* (plain base), *Magic* (1–2 affixes), *Cursed / Volatile* (strong upside paired with a genuine tradeoff like `-Armor` or `-Light Radius`), and *Unique* (hand-authored named relics with fixed signature effects).
* **Identification & Maintenance:** Higher-tier drops appear **Unidentified** until scanned by P.I.P., decoded by the Chronicler (`Orin` → `O. Rinn` → `Archivist Zero`), or appraised at town. Active **Era-Shift state** (*Past / Present / Future*) swaps the dungeon's affix pools and base item aesthetics, and gear carries durability repaired by the Craftsman lineage.
* **Initial Dungeon Entrances & Expansion Slots:** Act I opens with **3 authored monumental gate thresholds** featuring diegetic run-setup consoles (Difficulty, Depth, Weather Drift, Era-Shift)—**The Basalt Maw** (brass winch & bell), **The Sunken Weir Arch** (stone rune-dial plinth), and **The Split-Bulkhead Descent** (tri-circle blast doors & pressure terminal)—with reserved wilds sockets for additional Loop 2+/3+ entrances and *Time-Echo Ruin* anomalies.
* **Wilds Bestiary (Benign & Malevolent):** Outer wilds populate readable Hybrid 2.5D sprites tied directly to cooking, crafting, and loot (Act I baseline: 6 benign — *Lantern-Moth, Geode-Beetle, Spore-Hound, Weir-Strider, Silt-Turtle, Pipe-Wisp*; 6 malevolent — *Basalt Stalker, Shard-Mantis, Spore-Hulk, Rail-Burrower, Ruin-Sentinel, Leak-Wraith*). See **`seed_walker_act_i_bestiary_and_dungeon_gates.md`**.

### D. Displaced Weather System (Loop 2+ Unlock)
* **First Playthrough vs. Loop 2+:** On **Loop 1 (first playthrough)**, the simulation runs stable with clear atmospheric baselines so players read lighting, hubs, and dungeons cleanly. **Starting on Loop 2+ (after the first Seed Migration reset)**, temporal drift unlocks the **Displaced Weather System**—injecting *tropical-style bad weather* (warm torrential downpours, humid steam fog, gale gusts, dripping ceiling leaks, rippling puddles, and indoor vent spray inside instanced hubs) into non-tropical rocky, urban, and lunar settings.
* **Gameplay Effects (Loop 2+):** Alters visibility and wet-floor sound cues, boosts *Spore/Water* dungeon affix weights and lightning/hydro loot procs, shifts NPC banter inside instanced Flagons/Inns, and introduces subtle storm-driven shortcuts or hazards without needing biome swaps.

### E. Target Engine & Hybrid 2.5D Stack (Godot 4.3+ .NET)
* **Engine Choice:** **Godot 4.3+ (.NET, Standard Official Build)** — **GDScript + C#** split on Desktop/Steam-Deck PC-first, using **Origin-Shifting (`1 km × 1 km` sectors)** for jitter-free `24 km × 24 km` worlds & `-120 m → +220 m` verticality.
* **Key Stack & Visual Lock:** `godot_voxel` GDExtension, MagicaVoxel / Blockbench (`.glb` hubs, full-transform **modular Loop 1→6+ 3D voxel vehicles** with no peeking pilot, and **`96×96`–`128×128`+ high-detail sprites** — **4 mirrored** for dungeon/instanced trash, **8 full dirs** for hero, NPCs, all wilds, elites & bosses), **Dialogue Manager**, **Phantom Camera**, and custom normal-mapped Y-billboard shaders. See **`seed_walker_godot4_technical_plan.md`**.

### F. Soul-Thread Recurring Cast Matrix
| Archetype | Act I (Underworld) | Act II (Overworld) | Act III (Moon) |
| :--- | :--- | :--- | :--- |
| **Craftsman** | Bram the Geode-Smith | Bridget "Sparks" Vance | UNIT-88 "B.R.A.M." |
| **Merchant** | Saffron the Peddler | Safira Chen | The Curator |
| **Chronicler** | Old Man Orin | Professor O. Rinn | Archivist Zero |
| **Rival** | Vex the Delver | Capt. Vex | Echo-Vex |
| **Botanist** *(Side)* | Myra Moss-Thumb | Dr. Maya Moss | M.Y.R.A.-04 |
| **Engineer** *(Side)* | Kaelen Coal-Hand | Kade "Torque" Vance | Commander K. Vance |
| **Ferryman** *(Side)* | Toby Reed | Captain Tobias | Nav-Bot T0-B1 |
| **Collector** *(Side)* | Lady Vespera | Vespera Lux | The Archon of Style |
| **Dispatcher** *(Side)* | Maren Silt-Weaver | Dispatcher Maren | Relay-Keeper M.R.N.-09 |

---

## 5. LOCAL PROJECT FILE INDEX

All project documents generated in this kit:
* `seed_walker_master_specification_document.md` — **This document** (Master Spec & Index)
* `seed_walker_master_plan_original_concept_outline.md` — Original concept pitch & 3-Act structural comparison
* `seed_walker_act_i_completion_and_godot_roadmap.md` — Act I audit, 4-track gap closure plan & Godot 4 roadmap
* `seed_walker_act_i_world_rules_and_economy_spine.md` — **Sun-Marks** anti-Superman economy, zero-starvation/broken-gear safety nets, *Unseen-Sun* daily cycle, sandbox crafting ladder, `24 km` traversal math, Sanctum unlock, death/rescue & FTUE
* `seed_walker_architect_villain_and_unbound_tier.md` — Overarching villain (*Calder Vail / The Architect*), Loop 1→6+ reveal arc & Unbound endgame tier
* `seed_walker_story_bible_act_i_screenplay_package.md` — Core mythology, Soul-Thread cast & Act I main screenplay
* `seed_walker_act_ii_overworld_script.md` — Act II main screenplay (New Babel & Water/Air forms)
* `seed_walker_act_iii_moon_finale_script.md` — Act III main screenplay (Moon finale & 60s Seed Migration)
* `seed_walker_loops_d_j_vu_inventory_rules_supplement.md` — Carryover rules, Data-Cubes & Loop 2+ déjà vu dialogue
* `seed_walker_era_shift_gear_food_recipes_supplement.md` — Era-Shift Gear catalog & Food/Buff recipes
* `seed_walker_godot4_technical_plan.md` — Godot 4 engine choice, Hybrid 2.5D sprite/voxel pipeline, addons & milestones
* `seed_walker_combat_and_mastery_system.md` — Real-time AQ3D core + optional Chrono-Pause, dual targeting, unlimited weapon mastery & anti-Superman scaling
* `seed_walker_healing_cooking_and_rng_scaling.md` — Separated HP/Mana/Stamina/Chrono-Charge pools, Hearth-Spool (*Mint-Coil* → *Pulse-Tin*) recovery & Tin Blends, Let It Cool vs Lock In cooking, Town vs Wilds caps, RNG recipe scaling & living town progression
* `seed_walker_gap_audit_gear_slots_and_implants.md` — Act I gap audit vs. AQ3D/Terraria/WoW/Minecraft/RPO/Free Guy, 14+2 gear slots, gem socketing & 11-part body implants
* `seed_walker_housing_and_pet_system_future_plan.md` — Future Loop 3+ Anchor Terrace housing, 6-creature menagerie, 4-slot pet tack, egg incubator & full Material Rebirth sinks
* `seed_walker_act_i_side_towns_lineage_supplement.md`, `seed_walker_act_i_side_towns_scripted_dialogue_supplement.md`, `seed_walker_act_i_instanced_hubs_supplement.md`, `seed_walker_act_i_bestiary_and_dungeon_gates.md`, `seed_walker_act_i_frontier_towns_camps_and_holds.md`, `seed_walker_act_i_living_dialogue_and_enemy_lore.md` & `seed_walker_act_i_soundscape_and_audio_plan.md` — Act I side towns, dialogue, instanced hubs, wilds bestiary, dungeon gates, huge-scale frontier atlas, three-voice narration, dynamic NPC banter, named boss lore & adaptive soundscape plan
* `seed_walker_act_ii_side_districts_lineage_supplement.md`, `seed_walker_act_ii_side_districts_scripted_dialogue_supplement.md`, `seed_walker_act_ii_instanced_hubs_supplement.md` & `seed_walker_act_ii_soundscape_and_audio_plan.md` — Act II side districts, dialogue, instanced hubs & 5-stem adaptive soundscape plan
* `seed_walker_act_iii_side_sectors_lineage_supplement.md`, `seed_walker_act_iii_side_sectors_scripted_dialogue_supplement.md`, `seed_walker_act_iii_instanced_hubs_supplement.md` & `seed_walker_act_iii_soundscape_and_audio_plan.md` — Act III side sectors, dialogue, instanced hubs & 5-stem adaptive soundscape plan
* `seed_walker_buff_aura_vfx_system.md` — 6-tier visible buff, food & aura VFX escalation system
* `seed_walker_ui_ux_and_pip_guide_spec.md` — Hybrid A+B HUD, Live Paper-Doll Stage, Pre-Migration warning hook & P.I.P. Lantern-Line guide (`UI-1`–`UI-4`)
* `seed_walker_ui_cross_act_matrix.md` — All-Acts skin tokens, 12 gate consoles, 36 wild species echo pairs, boss HUD tiers, 15 hubs, cross-act Rumor Ledger & C# contracts (`UI-1`–`UI-14`)
* `seed_walker_menus_options_and_autosave_plan.md` — Living Title Screen, 5-tab Options (*Story Warmth*, Display/FSR 2, Captions, Controls), atomic split saves + locked `pre_migration_autosave`, anti-spam auto-save triggers, Shop `Buyback` (`20` items, `100%` refund), Seed Codes, Medals, Stats & Jukebox (`Wave 3`)
* `seed_walker_pre_godot_todo_and_staples_plan.md` — Master Pre-Godot checklist (`Waves 1–4 Complete`)
* `seed_walker_core_qol_and_controls_spec.md` — Canonical KBM/Controller keybind map, Quest/Contract Log (`[J]`), Inventory QoL, Salvage/Gem recovery & Dialogue History/Skip (`Wave 1`)
* `seed_walker_combat_feel_and_world_interactions.md` — Hitstop/buffer/coyote time, 9 status effects, town training dummy, world puzzles/water/stealth, free Way-Lantern warp + `Way-Knot` recall, Fog-of-War & 5 build loadouts (`Wave 2`)
* `seed_walker_cozy_extras_and_economy_sinks.md` — Fishing & Catch Log, *Three Lanterns* tavern game, Wandering Caravan, 5 Pet stances + Whistle recall & Town Investment sinks (`Wave 4`)
* `seed_walker_ui_micro_specs_and_endless_balance.md` — *Vex* race split HUD, gentle `0 HP` rescue card, *P.I.P. Codex Snapshot* photo mode & viewer, *Countess* replay UI, Steam Deck focus-ring rules & locked endless-play (`Loop 1 → 1,000+`) anti-Superman balance caps
* `seed_walker_act_i_player_npc_sprite_prompts.md` — Sprite prompts for Act I player & NPCs (Part 1)
* `seed_walker_act_i_frontier_creatures_bosses_sprite_prompts.md` — Sprite prompts for *Silt-Cross*, 7 camp keepers, 12 creatures, 5 mini-bosses, 4 dungeon & 2 world bosses, *Drill-Tank*, *Hearth-Spool* & *Golden Spectacles* (Part 2)
* `seed_walker_act_ii_player_npc_sprite_prompts.md` & `seed_walker_act_ii_world_creatures_dungeons_art_prompts.md` — Sprite & world/boss art prompts for Act II
* `seed_walker_act_iii_player_npc_sprite_prompts.md` & `seed_walker_act_iii_world_creatures_dungeons_art_prompts.md` — Sprite & world/boss art prompts for Act III
* `seed_walker_the_countess_prompts_and_stinger_renders.md` — Render prompts & Godot direction for *The Countess* (`Loop 10+` post-credits stinger)

### Companion Novel Deliverables & Expansion Sync (`/novel/` ↔ `/public/assets/novel/`)
* **`act_ii_overworld_expansion_bible.md`** — Act II sourcebook (`G2-A/B/C` gates, 12 species + 4 elites, Vance cousins, *Leviathan-09* 3-phase choreography, `T6–T9` progression) — synced into `seed_walker_act_ii_overworld_script_d7d163c9.md`.
* **`act_iii_moon_expansion_bible.md`** — Act III sourcebook (`G3-A/B/C` gates, 12 lunar species, canonical *Echo-Vex* audio log, 60s Migration beats, `T10–T12` progression) — synced into `seed_walker_act_iii_moon_finale_script_1fa6fc5b.md`.
* **`stage_03_story_bible_and_canon_log.md`** — Locked canon **`CL-01`–`CL-19`** (Vertical Spine, Living Cooling Circuit, 4-Note Master Clock, *Twist A/B/C*, and *Blended Ending `CL-19`*) — twists & finale synced into `seed_walker_architect_villain_and_unbound_tier.md`.
* **`seed_walker_complete_first_draft.md`** & **`book_jacket_copy.md`** — Compiled clean manuscript (**52 chapters + 6 interludes + `SC-53` post-credits stinger, `64,574` words / `5,461` lines**) plus jacket blurb/flap copy paired with concept jackets **`NJ-A`–`NJ-E`**.