# PROJECT: SEED-WALKER — ACT I COMPLETION & GODOT 4 ROADMAP

**Document Type:** Audit, Gap Closure Plan & Pre-Production Roadmap  
**Scope:** Bringing **Act I** up to full source-material parity across **setting, story, sandbox mechanics, visual prompts, and Godot 4 build readiness**  
**Status:** All 4 Tracks Completed — Ready for Godot 4 Vertical Slice (M0–M2)

---

## 1. WHAT IS ALREADY LOCKED (STRONG BASELINE)

Act I already has a cohesive core across these completed pillars:
* **Visual & Audio Identity:** *Hybrid 2.5D* (3D voxel environments + normal-mapped multi-view `Sprite3D`), *"Warm Stone, Unseen Sun"* diffused godray ceiling, lightweight warm-weather wardrobe rule, and 5-stem adaptive soundscape built around **Toby's 4-note motif** (`D4–A4–F#4–E4`).
* **World Footprint, Verticality & Camera Rule:** **`24 km × 24 km`** subterranean basin (`~45 km` parallax rings) stacked vertically (`-120 m` ravines → `+220 m` hanging shelves & multi-level dungeon shafts), fixed **Geode-Hearth** anchor, **4 randomized side towns** (*Spore-Mire, Cinder-Shelf, Glass-Weir, Silt-Cross*), **7 friendly camps**, **7 enemy holds**, **3 initial gates** (`G-A, G-B, G-C`), and **adaptive camera POV** (wide vista in wilds ↔ tight sprite-showcase framing in towns/instances).
* **Core RPG Systems:** Real-time *AQ3D*-style combat + optional *Chrono-Pause*, dual targeting, unlimited logarithmic weapon mastery, separated **HP / Mana / Stamina / Chrono-Charge** pools, **Hearth-Spool** recovery (*Draw / Winds / Tin Blends*, evolving *Mint-Coil → Pulse-Tin*), *Let It Cool* vs. *Lock In* cooking RNG, **16 equipped carryover slots + 11 body implants**, colorblind-safe gem socketing, **Data-Cubes**, and **Loop 3+ Anchor Terrace Housing & Pet Menagerie** future plan.
* **Narrative Voice & Cast Matrix:** **Three-Voice Narration** (*Hero Inner Thoughts* + earnest *Butters*-inspired **P.I.P.** riffs + *Unseen "Watcher"*), **"The Unlisted Seed-Walker"** (*Free Guy* × *Ready Player One* origin & **4-Way Mirror**), **8-tag Living World NPC dialogue deck** (cross-NPC gossip & world milestones), **Calder Vail (*The Architect*)** Loop 1→6+ arc with **Golden Spectacles** relay + universal ***Wax & Wane*** scaling, and **16 detailed Act I elites, mini-bosses, dungeon bosses & world bosses**.

---

## 2. IDENTIFIED GAPS (TRACKS 1–4)

### Track 1 — World Rules, Sandbox Spine & Canon Cleanup *(COMPLETED)*
*Fixes internal drift across older docs and gives the `24 km` world concrete day-to-day gameplay rules.*
* **Canon Sync Fixes *(Done)*:**
  * Updated stale *"6 equipped carryover slots"* lines to **16 equipped slots + 11 implants** (Godot plan & Combat spec).
  * Removed leftover heavy-wardrobe / obsolete terms (`emerald cloak`, Orin's `heavy tattered robe`, `Flux-Cloak` → `Flux-Sash`, `Cold Resistance` → `Damp-Chill Resistance`).
  * Closed the stale *"Cooking Minigame?"* open note and standardized canonical filenames in cross-references.
* **Setting Texture, Anti-Superman Economy & Sandbox Spine *(Done — see `seed_walker_act_i_world_rules_and_economy_spine.md`)*:**
  * Locked **Sun-Marks (`SM`)** with logarithmic income & luxury pricing vs. **flat basic upkeep**, **zero lethal starvation**, **never-breaking gear** (free 50% Cold-Iron Patch vs. paid 100% Honed Polish), 24-min *Unseen-Sun* rhythm, *Geode-Hearth* guilds, 6-tier mining/building ladder, `24 km` traversal speed math, Bedrock Sanctum unlock, death/rescue rules, and First 30 Minutes FTUE.

### Track 2 — Full Act I Story Expansion & *Silt-Cross* Coverage *(COMPLETED)*
* **11-Scene Act I Main Screenplay *(Done — `seed_walker_story_bible_act_i_screenplay_package.md`)*:** Added *The Amber Flagon* / **Hearth-Spool** scene, `24 km` bridge panorama, **Silt-Cross** hook, **sharp/cynical Vex** rivalry & quiet ledge (shifting to earned respect at *Core-Wyrm*), **P.I.P.'s *Lantern-Hour* slip**, pre-launch farewells, and **Loop 1→3+ Tri-Circle Door** payoffs.
* **Side-Towns, *Silt-Cross* & Boss Scripts *(Done — `seed_walker_act_i_side_towns_scripted_dialogue_supplement.md`)*:** Added *Scene E* (`Silt-Cross / TRANSIT AXIS 00`), *Scenes F–H* (`G-A`, `G-B`, `G-C` threshold & boss scripts), *Scene I* (camp keeper porch beats + rotating `0 HP` rescue vignettes).
* **5th Soul-Thread Lineage & Hub Matrix *(Done)*:** Added **Maren Silt-Weaver → Dispatcher Maren → Relay-Keeper `M.R.N.-09`** across Acts I–III Lineage docs + Master Spec cast matrix, and added **Silt-Cross** as the 5th column in the Act I Instanced Hub Matrix.

### Track 3 — Act I Visual Prompt Pack (Part 2) *(COMPLETED)*
* **Cohesive Prompt Sheet *(Done — `seed_walker_act_i_frontier_creatures_bosses_sprite_prompts.md`)*:** Locked style suffixes matching Part 1, **Silt-Cross** cast + secondary residents, **all 7 camp keepers**, **12 wild creatures** (incl. saddled *Geode-Beetle*), **5 named mini-bosses**, **4 dungeon bosses** + **2 world bosses**, **Drill-Tank** (base + `SUB-LEVEL B`), **Hearth-Spool**, **Way-Lantern Pylon**, *Silt-Cross* bridge kit, and the **Golden Spectacles** trademark prop.

### Track 4 — Godot 4 Production Blueprint v2 (Actual Build Plan) *(COMPLETED)*
* **Locked Architecture *(Done — `seed_walker_godot4_technical_plan.md`)*:** Official Godot 4.3+ .NET (**GDScript + C#**), **Origin-Shifting `1 km × 1 km` sectors** (`24 km × 24 km`, `-120 m → +220 m` verticality), **`96×96`–`128×128`+ high-detail sprites**, **4 mirrored** (dungeon/instanced trash) vs. **8 full dirs** (hero, NPCs, all wilds, elites & bosses), **full *Final Fantasy* transformation 3D voxel `.glb` vehicles** with modular Loop 1→6+ customization, `Phantom Camera` presets, `res://` tree, Autoload boot order, C#/`.tres` schemas, Steam Deck parity, and **Phase 1 Vertical Slice (M0–M2)** cutline.

---

## 3. PICK AN OPTION TO PROCEED

| Option | What Gets Built Next | Best If You Want… |
| :--- | :--- | :--- |
| **Option A — Foundation First** *(Track 1)* | New **Act I World Rules & Progression Spine** doc + clean up canon drift across existing docs (`16+11` slots, wardrobe, stale notes, filenames). | Rock-solid rules, economy, `24 km` traversal math, and zero contradictions before writing more scenes. |
| **Option B — Story First** *(Track 2)* | Expanded **Act I Full Screenplay** (middle movie beats, Vex rivalry, P.I.P. bond beat, `G-A/G-B/G-C` bosses) + **Silt-Cross** hub/lineage/dialogue pack. | To nail the movie-game heart, pacing, and full 4-town cast before locking engine details. |
| **Option C — Build First** *(Track 4)* | **Godot 4 Production Blueprint v2** (`24 km` origin-shift/streaming, adaptive camera presets, locked open decisions, `res://` tree, `.tres`/JSON schemas, Vertical Slice checklist). | To jump straight into setting up and prototyping the actual Godot 4 project. |
| **Option D — Full Act I Lock** *(Tracks 1 → 2 → 3 → 4)* | Knock out every track sequentially in focused passes—updating the workspace docs & indexes cleanly at each stage. | A completely unified, production-ready Act I bible from lore down to Day-1 Godot specs. |

---

## 4. QUICK DECISIONS TO LOCK (WHENEVER READY)
* [x] **Currency Name:** **Sun-Marks (`SM`)** *(Act II: Cred-Chips · Act III: Prism-Scrip)* with flat basic upkeep & scaled luxury costs.
* [x] **Bedrock Sanctum Unlock:** Any **2 of 3 gates** (`G-A/G-B/G-C`) + *Cinder-Shelf* titanium nosecone on Loop 1 *(all 3 weakens Phase 1 shell; Loop 2+ allows direct rush)*.
* [x] **Godot Language:** **GDScript + C# (.NET)** on standard official Godot 4.3+ .NET build.
* [x] **`24 km` Precision:** **Origin-Shifting (`1 km × 1 km` streaming sectors)** around `(0, 0, 0)`.
* [x] **Sprite Resolution & Facing:** **`96×96`–`128×128`+ high-detail** for faces/hands; **4 mirrored** (dungeon/instanced trash) vs. **8 full dirs** (hero, NPCs, all wilds, elites & bosses).
* [x] **Vehicle Rendering:** **Full *Final Fantasy* transformation 3D voxel `.glb` rigs** (no peeking pilot) with modular **Loop 1→6+** upgrades & customization.

---

## 5. SESSION CHECKPOINT & WHAT TO PLAN NEXT *(Pause Bookmark)*

**Pause Verified:** All **32 design documents** are synced, indexed in the Master Spec, and reflected cleanly across the workspace. **Starting a Godot project right now *does* feel a little early—and that's smart instinct.** The story heart, Act I spine, and engine rules are locked, so the best next step when you come back is a few low-stress **design-first passes** before opening an editor:

### Recommended Next Planning Items *(Pick Any When You Return)*
1. **Modular Vehicle Blueprint & Upgrade Tree (Loops 1→6+):** Flesh out all 6 hardpoints, upgrade materials, customization unlocks, and cross-Act carryover rules for **Drill-Tank → Hydro-Sub / Airship → Starfighter / Rocket Mech** (plus exact transformation feel and use cases in wilds/dungeons).
2. **Open Systems Numbers & Tuning Pass:** Decide **P.I.P. snacks/battery buffs**, exact **Displaced Weather** shift timing, **dungeon floor depth** (`2–5+` floors), cursed/unique drop rates, **P.I.P. identification cost**, and **Time-Echo Ruin** spawn rate.
3. **Act II & Act III Parity Pass:** Give *New Babel* and *Crater-01* the same richness Act I now has—**World Rules / Economy (`Cred-Chips` & `Prism-Scrip`)**, named bestiaries & dungeon bosses, **Golden Spectacles** beat placement, and Loop 1→6+ **Calder Vail** face-to-face scenes in *The White Atrium*.
4. **Act I & II *Free Guy / RPO* Relationship Beats:** Flesh out the **Vex ↔ P.I.P. ↔ Hero** trio scenes (e.g., quiet side-camp banter, *Vex*'s turning points, and the **4-note melody** payoff across all 3 eras).
5. **Visual Style Test Sheet *(Before Full Art Batch)*:** Whenever you're ready for images, generate just **3–4 anchor test sprites/renders** (Hero, *P.I.P.*, *Bram*, and one *Unseen-Sun* corner of *Geode-Hearth*) to lock the exact pixel/voxel feel before commissioning bulk sheets.
6. **Out-of-Game Menus & Unified Options Menu *(Locked v2.0 — Wave 3 Complete)*:** Living Title Screen, `3` Profile Slots, `Seed Archive`, Pause Menu, **5-Tab Options Menu** (*Gameplay & Safety*, *Display & Graphics*, *Accessibility & Subtitles*, *Audio*, *Controls*), **Shareable Seed Codes**, **Medal Ledger**, **Lifetime Stats**, **Jukebox / Sound Test**, and **Steam Deck Sleep/Resume & Cloud Sync** rules. See `seed_walker_menus_options_and_autosave_plan.md`.
7. **Auto-Save, Checkpoint & Recovery System *(Core Rules Locked)*:** Split atomic writes for `meta_save.json` vs. `seed_save.json` with rolling `3`-copy backups, **locked `pre_migration_autosave`** + **First-Time Migration Warning Gate**, and **logical anti-spam auto-save triggers** (`10 min` wilds timer, town/safe-zone entry with cooldown, dungeon enter/exit, mini-boss/boss threshold, pre-world-boss ring, and debounced post-shop save paired with a **`20`-item `100%` refund `Buyback` tab**). See `seed_walker_menus_options_and_autosave_plan.md`.
8. **Remaining In-Game UI Polish Specs:** Design the **Rival Ghost Race Split HUD**, gentle **`0 HP` Rescue Vignette**, **Photo / *P.I.P.* Codex Snapshot Viewer**, **`Loop 10+` Credits/Stinger Replay UI**, and **Steam Deck / Controller focus-ring audit** to pair with locked mockups `UI-1`–`UI-14` and `seed_walker_ui_cross_act_matrix.md`.
9. **Pre-Godot Game Staples & QoL Checklist *(Waves 1–4 ALL LOCKED!)*:** Waves 1–4 complete across `seed_walker_core_qol_and_controls_spec.md`, `seed_walker_combat_feel_and_world_interactions.md`, expanded `Menus, Options & Auto-Save Plan`, and `seed_walker_cozy_extras_and_economy_sinks.md`. See `seed_walker_pre_godot_todo_and_staples_plan.md`.

### Green-Light Signal for Starting Godot (`M0`)
Open the real **Godot 4.3+ .NET** project once **#1 (Vehicle tree)** and **#2 (Tuning numbers)** feel good to you—and keep the first prototype tiny: **just one `1 km` cavern strip, the Hero moving + mining Sun-Ore, P.I.P. following, one *Hearth-Spool* Draw, and the camera zooming between wilds and a doorway.** Nothing bigger until that single minute feels awesome to play.
