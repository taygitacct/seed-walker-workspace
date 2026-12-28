# PROJECT: SEED-WALKER — ACT I WORLD RULES, ECONOMY & PROGRESSION SPINE

**Document Type:** Act I Core Rules, Anti-Superman Economy, Sandbox Ladder, `24 km` Traversal & FTUE  
**Pairs With:** `seed_walker_act_i_frontier_towns_camps_and_holds.md`, `seed_walker_combat_and_mastery_system.md`, `seed_walker_healing_cooking_and_rng_scaling.md` & `seed_walker_act_i_completion_and_godot_roadmap.md`  
**Core Mandate:** **No "Superman Effect" in Combat OR Currency · No Starvation or Broken-Gear Soft-Locks**  
**Status:** Locked Blueprint (Pre-Production)

---

## 1. CURRENCY & ANTI-HYPERINFLATION ECONOMY (*"SUN-MARKS"*)

Just like combat mastery avoids infinite linear bloat, *Seed-Walker*'s economy must **keep earning gold exciting on Loop 1 and Loop 25**—without ever letting a veteran buy out every vendor on minute one or trapping a struggling player with zero coins, empty stomachs, and shattered tools.

### A. Currency Lineage (Acts I → II → III)
* **Act I (*Underworld*):** **Sun-Marks (`SM`)** — warm stamped brass-and-amber chits minted in *Geode-Hearth*.
  * *(Act II echo: **Cred-Chips** · Act III echo: **Prism-Scrip** — same core ledger, era-skinned art and flavor.)*
* **Seed Migration Purse Rule:** Loose `Sun-Marks` reset alongside base storage during the Act III Seed Migration, **except** veterans always begin a new Seed with a small **Seed-Stipend** (`120 SM` max—enough for a warm bowl, a spare *Tin Blend* herb, and dye, *never* enough to buy end-game gear on arrival). Trade value you *genuinely want to carry forward* must be invested into **Equipped Gear, Implants, Active Backpack items, or compressed Data-Cubes**.

### B. Anti-Superman Currency Curve (Flat Basics, Scaled Luxuries)
To keep wealth meaningful without runaway millions:

```
Sun-Mark Drop Multiplier = 1 + 0.45 * ln(1 + (loop - 1) * 0.85)
Luxury Price Multiplier  = 1 + 0.48 * ln(1 + (loop - 1) * 0.85)
Basic Upkeep Multiplier  = 1.00  (FLAT — never inflates!)
```

| Loop | Income Mult | Basic Upkeep *(Broth / Patch / Ferry)* | Luxury & Endgame Costs *(Pots, Gems, Straps, Cosmetics)* | Feel Check |
| :--- | :--- | :--- | :--- | :--- |
| **Loop 1** | `1.00×` | `1.00×` *(pocket change)* | `1.00×` | Every chest and bounty feels rewarding |
| **Loop 2** | `1.28×` | `1.00×` *(effortless)* | `1.30×` | Richer choices, still budgeting for big upgrades |
| **Loop 5** | `1.67×` | `1.00×` *(effortless)* | `1.72×` | Big hauls chase *Tin Blends*, *Implants*, & *Sockets* |
| **Loop 10** | `1.97×` | `1.00×` *(effortless)* | `2.05×` | Never "billionaire numb"—big buys still feel earned |
| **Loop 25** | `2.38×` | `1.00×` *(effortless)* | `2.48×` | Healthy long-tail economy for endless replays |
| **Loop 100** | `2.99×` | `1.00×` *(effortless)* | `3.13×` | Tightly balanced—zero integer bloat |

### C. Act I Baseline Price Anchor (*Loop 1 `Sun-Marks`*)
| Category | Item / Service | Loop 1 Price | Scaling Rule |
| :--- | :--- | :--- | :--- |
| **Basic Sustenance** | *Fresh-Spawn Bowl* (1×/day at *Saffron* / *FC-1*) | **Free** | Always Free |
| **Basic Sustenance** | *Glow-Cap Broth* / Road Ration | `8 SM` | **Flat (`1.0×`)** |
| **Travel** | *Weir Rowboat / Silt-Cross Caravan Ride* | `12 SM` | **Flat (`1.0×`)** |
| **Emergency Gear Care** | *Bram's Cold-Iron Patch* (0% → 50% durability) | **Free** | Always Free |
| **Full Care & Edge** | Full 100% Repair + **Honed Polish** (`+5%` edge, 20 min) | `25–60 SM` + scrap | Gentle (`~1.0–1.5×`) |
| **Appraisal** | Slow *P.I.P.* scan / Basic Orin check | **Free** *(1 per run/rest)* | Always Free |
| **Appraisal** | Instant Batch ID *(Magic / Cursed / Unique)* | `30 / 60 / 120 SM` | Scaled Luxury |
| **Crafting & Growth** | **Cooking Pot** (*Clay → Vintage Brass*) | `180 → 550 SM` | Scaled Luxury |
| **Inventory & Rig** | **Subspace Strap** *(alt. to quest reward)* / Dye Pack | `420 SM` / `95 SM` | Scaled Luxury |
| **Sockets & Fashion** | Gem Merge (3-to-1) / *Vespera* Transmog Archive | `140 SM` / `160–400 SM` | Scaled Luxury |
| **Endgame / High-Risk** | Dungeon Gate Modifier Writ / *Implant Tuning* | `150–380 SM` | Scaled Luxury |

### D. Zero-Starvation & Zero-Broken-Gear Safety Nets
Players should feel **risk, reward, and pride in maintenance**—never miserable babysitting:
1. **No Lethal Starvation:** *Seed-Walker* has **no death-by-hunger meter**. Eating meals fuels **stat buffs, regen-over-time, and stamina rhythm**; running on an empty stomach simply removes *bonus* buffs and plays a lighthearted *P.I.P.* belly-rumble joke—you can *never* starve to death.
2. **Gear Never Breaks Permanently:** Hitting **`0` Durability** puts an item into **Dulled / Cracked State** (`-20%` effective stat roll, cosmetic scuffs, dull spark sound). It **never vanishes, deletes, or unequips**.
3. **Free 50% Patch vs. Paid 100% Honed Polish:** Any broke player can hit **Bram's Anvil, Foreman Rill (`FC-3`), or a Camp Field Anvil** for a **free Cold-Iron Patch to 50%**. Spending `Sun-Marks` + scrap restores **100% plus a crisp Honed bonus (`+5%` damage/armor/mining speed)**—turning maintenance into a *rewarding upgrade ritual* instead of a tax.
4. **Always-Available Hearth-Spool:** **Hearth-Spool** **Winds** refill free at every safe hearth, Waystation, Inn, and partially rewind in the field via **Spool Tension** (*Sun-Ore* chips, enemy hold braziers, clean interrupts)—zero consumable potion bankruptcy!
5. **Anti-Hoarding Sell Curve:** Vendor buyback prices stay gentle (`20–30%` of buy value, capped per day per tiny stall) so dumping 100 junk bats never breaks progression; **salvaging** excess gear at Bram's forge into *Iron-Voxels*, *Ancient Brass*, and *Dust* stays just as rewarding.

---

## 2. UNIFIED DERIVED SCALING MATRIX (*Grinder-Friendly, All Systems Active Act I*)

All 16 gear slots, 11 body implants, 4 resource pools, durability/patch-polish, sockets, ring polarity, cooking, and Era-Shift are **live from Act I** with bonuses scaling alongside progression. Enemy threat derives from **expected** Hero Power (`Mastery × Gear Pool`) divided by the target ratio—so normal progression feels balanced, **and grinding hard legitimately lets you feel "god-tier" for a level or zone**:

| Loop | Weapon Mastery *(typical)* | Expected Gear Pool | Derived Normal Threat | Income Mult | Luxury Cost Mult | Target Normal Ratio (*Climb → Plateau*) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Loop 1** | `Lv 4` *(1–7)* | `1.15×` | `1.07×` | `1.00×` | `1.00×` | `0.88× – 1.85×` *(Wonder & payoffs)* |
| **Loop 5** | `Lv 50` | `1.48×` | `2.39×` | `1.67×` | `1.72×` | `0.86× – 1.98×` *(Veteran flow)* |
| **Loop 10** | `Lv 100` | `1.65×` | `3.02×` | `1.97×` | `2.05×` | `0.86× – 2.08×` *(Tactical poise)* |
| **Loop 25** | `Lv 300` | `1.82×` | `4.05×` | `2.38×` | `2.48×` | `0.88× – 2.15×` *(Enduring climb)* |

* **Rule of Thumb (*Wax & Wane* + Grinder Freedom):** Completing a gear tier drops normal patrol mobs cleanly below you (`1.45×–2.20×`), while grinding extra levels/gear inside a tier pushes you past `2.25×` freely. Pushing into a deeper ring, gate, or Loop lifts threat back ahead (`0.86×–0.95×`). **Bosses** stay tuned around `0.90×–1.26×` at expected progression. See `seed_walker_ui_micro_specs_and_endless_balance.md`.

---

## 3. THE "UNSEEN-SUN" DAILY CYCLE & GEODE-HEARTH CULTURE

### A. 24-Minute Subterranean Rhythm *(No Visible Sun Disc)*
| Phase | Duration | Ceiling & Lighting Cue | Living World Shift |
| :--- | :--- | :--- | :--- |
| **Amber Dawn** | `5 min` | Warm honey glow blooms through rolling cloud strata; rising mist | *Saffron* opens fresh broth; caravan wagons leave *Silt-Cross*; *Weir-Striders* chirp loudly |
| **Godray Midday** | `9 min` | Tall crisp volumetric pale-gold shafts sweep canyon terraces | Peak visibility across `24 km`; benign *Geode-Beetles* bask; lowest *Basalt Stalker* ambush radius |
| **Quartz Dusk** | `5 min` | Violet-amber refraction; cool blue crystal bounce rises in shadows | *Lantern-Moths* emerge around bridges; *Bram* banks outer embers; tavern lute begins tuning |
| **Lantern-Hour** | `5 min` | Soft indigo twilight lit strictly by amber town lamps & glowing mushrooms | **Toby's "Moon-Tide"** swells at *Glass-Weir* (secretly *Sector 01* coolant pressure purge!); *Leak-Wraiths* slightly bolder |

### B. Everyday Underworld Culture & Guilds
* **"The Quilt":** What locals affectionately call the drifting milky-gold cloud ceiling. Nobody alive has seen a star; children dare each other to guess *"what hides above the seam."*
* **Four Everyday Guilds** (giving ordinary NPCs daily purpose beyond quest icons):
  1. **Lantern-Bearers** (*Hobb*, *Maren*) — Keep Way-Lantern oil fresh, hang trail bells, escort caravans through *Silt-Cross*.
  2. **Iron-Cutters** (*Bram*, *Kaelen*, *Rill*) — Quarry *Sun-Ore*, maintain mine rails, enforce the brass *Shift Bell* tradition.
  3. **Weir-Keepers** (*Toby*, *Old Sal*, *OpalNet*) — Read water-level tide marks, farm *Weir Roe*, listen for deep cavern hums.
  4. **Cap-Tenders** (*Myra*, *Linnea*, *Saffron*) — Cultivate *Glow-Caps*, harvest silk from *Lantern-Moths*, trade dye salts.
* **Annual Tradition — *The Sun-Chime*:** Once every seven basin cycles, townsfolk tie spare brass scraps and chalk wishes to the *Geode-Hearth* bridge cables so the warm breeze rings them together. *(Loop 3+ subtle tearjerker: *Old Man Orin* quietly ties a blank ribbon with the Hero's boot-print stamp.)*

---

## 4. ACT I SANDBOX SPINE (*MINECRAFT / TERRARIA* PILLAR)

### A. Mining, Crafting Bench & Gear Tier Ladder
Every tier requires **exploring a new biome/ring** and rewards **visible upgrades**, without letting a single ore skip three tiers:

| Tier | Key Material | Source Region | Crafting Station | Notable Unlocks |
| :--- | :--- | :--- | :--- | :--- |
| **T0 — Starter** | Rough Basalt & Timber | Cold Open Tunnel | Hands / Campfire | Starter Pick, lean-to shelter, basic *Glow-Cap Broth* |
| **T1 — Sun-Ore** | *Sun-Ore*, *Glow-Caps*, *Silk* | Inner Roads (`0–6 km`) | **Bram's Basic Forge** | Sun-Pick, *Hearth-Spool* Mk. I, *Way-Lantern* fuel |
| **T2 — Iron-Voxel** | *Iron-Voxels*, *Crystal Honey*, *Hides* | Crossroads & *EH-1* (`6–11 km`) | **Anvil + Apothecary Pot** | Reinforced weapons, *Spore-Cap Stew*, **Mk. I Brass Cube** |
| **T3 — Cinder Alloy** | *Cinder Ore*, *Rusted Rivets*, *Quartz* | *Cinder-Shelf*, *G-A* & *G-B* approaches | **Steam-Bellows Bench** | **Drill-Tank Frame**, *Hydro-Seal*, **Facet/Cabochon** sockets |
| **T4 — Titanium Flake** | *Sector 01 Flake*, *Coolant Vials*, *Ancient Brass* | *Shaft 3*, *G-C* Perimeter & Dungeons | **Tinker Rig Bay** (*Cinder-Shelf*) | **Subspace Strap**, *Drill-Tank* Reinforced Nosecone, early **Implants** |
| **T5 — Earth-Core** | *Earth-Core*, *Tri-Circle Shards* | *Bedrock Sanctum* (`Core-Wyrm`) | **Vehicle Fusion Rig** | Full **Drill-Tank** ascent form → Act II (*New Babel*) |

### B. Why Build Voxel Structures *Before* Loop 3+ Housing?
To honor the *Minecraft/Terraria* pillar without spoiling the Loop 3+ **Anchor Terrace** homestead:
* **Field Windbreaks & Storm Shelters:** On **Loop 2+**, placing low basalt walls/awnings shields wilds campfires from **Misplaced Monsoon** gusts so rest refills smoothly.
* **Practical Terrain Bridging:** Players can carve footholds, build quick timber bridges across lava chutes/gorges, and drop stepping-platforms to climb onto **Old Lantern-Back** or reach secret canyon ledges.
* **Expedition Stash Posts:** Simple forward chests & markers placed near `G-A/G-B/G-C` speed up Loop farming *(while clearly flagged as part of the current **Seed**—only packed Backpack & Data-Cube items survive Act III Migration!)*.

---

## 5. `12–16 KM` PLAYABLE BASIN TRAVERSAL & SPEED MATH *(Framed by `24 km` Horizon Vistas)*

Targeting a **`12–16 km` playable Act I basin** keeps sweeping grand-scale travel alive while giving us dense room to pack encounters, side-road flavor, forage pockets, and *Vex* race markers between towns — framed by distant `24 km` parallax vista silhouettes:

| Traversal Mode | Speed | Geode-Hearth → Outer Gate (`~6–8 km`) | Unlock Beat |
| :--- | :--- | :--- | :--- |
| **On Foot (Walk / Jog)** | `6 m/s` | ~17–22 min *(~7 min to `G-0` at `2.5 km`!)* | Cold Open |
| **Sprint *(Stamina)*** | `9.5 m/s` | ~10–14 min *(~4.4 min to `G-0` at `2.5 km`!)* | Cold Open *(with food/stamina)* |
| **Grapple-Line *(Ledges/Gorges)*** | `22 m/s` burst | Cuts ridge loops drastically | Early *Vex* chase / *Trestle* |
| **Geode-Beetle Mount** *(tame trot)* | `18 m/s` | **~5–7 min** raw *(~2 min w/ relays)* | *Silt-Cross* / *FC-2* |
| **Drill-Tank Cruise** *(open basin)* | `24 m/s` | **~4–5 min** *(ignores rough gravel)* | **2-min loaner in Hour 1**; owned mid-Act |
| **Silt-Cross Caravan Express** | `35 m/s` / skip | **~1 min** *(ride scenic vista or skip!)* | First visit to *Silt-Cross* |
| **Way-Lantern Pylons** | **Instant** | **0 sec** *(once lit)* | Touch at any hub, camp, or cleared hold |

* **Design Rule:** Every `1–2 km` along main roads contains a **sightline reward or flavor encounter** (a warm camp lantern, roaming caravan, benign herd, hidden alcove, *Vex* marker, or mini-ambush) so the wide wilds camera feels rich and lived-in — never hollow stretching.
* **Vertical Exploration Rule:** Always keep an inviting high ledge, suspended walkway, or deep shaft visible above/below eye level. **Grapple-Lines**, carved voxel stairs, timber scaffolds, and *P.I.P.* wind-cushion soft landings (limiting lethal fall frustration) encourage climbing every terrace and dropping into every hidden ravine.

---

## 6. CRITICAL PATH, BEDROCK SANCTUM UNLOCK & DEATH / RESCUE

### A. Opening the *Bedrock Sanctum* (*Core-Wyrm* Finale)
* **Loop 1 Standard Path:**
  1. Complete **any 2 of the 3 Initial Gate Bosses** (`G-A Foreman Grate`, `G-B Bell-Keeper`, or `G-C Index-Null`) to recover **2 Resonance Keys**.
  2. Complete ***Cinder-Shelf* Shaft 3 ("The Flat Wall")** to forge the **Titanium Nosecone** for your *Drill-Tank*.
  * *(Bonus Reward for Thorough Players: Clearing **all 3** Gates shatters the Core-Wyrm's outer amber shell in Phase 1, awards a bonus **Unique** chest, and unlocks the full Act I send-off gossip from every town!)*
* **Loop 2+ Veteran Freedom:** Players who already know the way (or carry strong *Chrono*/vehicle upgrades) can attempt a **direct rush into the Bedrock Sanctum** early—facing an un-weakened **Core-Wyrm** with extra armor plates, earning bespoke *Vex* & *Orin* disbelief lines!

### B. Death & Rescue Rules (Zero Punishment Spiral)
When **HP hits `0`** anywhere in the `24 km` basin or inside a procedural dungeon:
1. **Snappy Rescue Vignette (2–3 sec):** *P.I.P.* fires an emergency flare; you awaken at the **nearest lit Way-Lantern, Friendly Camp, or Inn** with a short rotating flavor beat (*Hobb's warm blanket*, *Maren's pack-lizard nudge*, or *Vex grumbling as he drops you off*).
2. **Modest Stakes — Zero Lost Soul/Gear:**
   * **Keep:** All equipped gear, implants, backpack items, blueprints, quest progress, and **Mastery XP**.
   * **Modest Cost:** Lose active cooked meal *bonus buff*, spend `−1` **Hearth-Spool** Wind (rewinds at the hearth you just woke at), add `-10%` durability wear (always patchable free to `50%`!), and drop **`15%` of loose expedition `Sun-Marks`** *(soft floor: if carrying `< 40 SM`, penalty is **`0 SM`** so broke players never spiral)*.

---

## 7. FIRST 30–60 MINUTES (FTUE BEAT SHEET — *Physically Verified Distances!*)

| Time | Beat | Location & Camera POV | Core Mechanic Learned |
| :--- | :--- | :--- | :--- |
| **`0–4 min`** | **Cold Open — First Block** | Pitch-black cavern *(tight POV)* | Mine **Sun-Ore** → meet **P.I.P.** → first **Hero thought + P.I.P. mind-read** |
| **`4–9 min`** | **Bridge Reveal & *Geode-Hearth*** | *Grand Entry Bridge* *(wide sweep → tight town)* | **The Watcher** card, meet **Bram** (free 50% patch), **Saffron** (free broth), & **rented room + 2 planters!** |
| **`9–14 min`** | ***The Amber Flagon* & *Orin's Parlor*** | Instanced hubs *(tight cozy POV)* | **Hearth-Spool** *Draw*, **Let It Cool / Lock In** stove peek, meet **Orin**, **tri-circle door**, & **Vex** |
| **`14–22 min`** | **Into the Inner Wilds (`0–2.5 km`)** | Inner Road → *FC-1 Glow-Trail* *(smooth pull-back to wide POV!)* | Benign *Lantern-Moths*, first **Basalt Stalker** duel (Block/Parry + optional *Chrono-Pause*), simple **Build Mode** bridge (`10–15` blocks), light **Way-Lantern** |
| **`22–30 min`** | **First Dungeon Taste (`G-0` Training Vault, `2.5 km` out)** | Compact **Assay Vault** *(physically reachable in ~4.4 min sprint!)* | Diegetic **winch-bell console**, first *Unidentified* drop, *Spool Tension* rewind, *Snag-Jaw* intro & extract *(full `G-A/B/C` gates lie deeper in the `6–8 km` outer ring!)* |
| **`35–50 min`** | **Loaner *Drill-Tank* Taste *(2 Minutes!)*** | *Cinder-Shelf* trestle haul-run | **Borrow a loaner Drill-Tank** for a thrilling 2-min ore-smash burst before handing it back to Kaelen — hooks the fantasy before Hour 1 ends! |

---

## 8. GODOT 4 IMPLEMENTATION HOOKS
* **`EconomyConfig` (`.tres`):** Holds `income_mult(loop)`, `luxury_price_mult(loop)`, `FLAT_BASIC_ITEMS`, `free_patch_cap = 0.50`, and `death_sm_loss_pct = 0.15` (`min_wallet_floor = 40`).
* **`DayCycleManager` (`Autoload`):** Drives the 24-minute **Unseen-Sun** loop (`AMBER_DAWN`, `GODRAY_MIDDAY`, `QUARTZ_DUSK`, `LANTERN_HOUR`), shifting `DirectionalLight3D` elevation, cloud-ceiling shader tint, *Weir* water tide height, and **NPC schedule/Dialogue Context Deck** tags.
* **`SanctumGateState`:** Tracks `{ gates_cleared: Array[String], titanium_nosecone: bool, loop_rush_attempted: bool }` so both Loop 1 pacing and Loop 2+ sequence-breaks resolve cleanly.
