# PROJECT: SEED-WALKER — ACT I FRONTIER ATLAS: SIDE TOWNS, CAMPS & ENEMY HOLDS

**Document Type:** Act I World Scale, Procedural Side-Towns, Friendly Camps & Enemy Strongholds Blueprint  
**Target World Scale:** **HUGE Act I Subterranean Basin** (`2.4 km × 2.4 km` outer wilds footprint; *Geode-Hearth* centered as the warm anchor)  
**Core Replay Rule:** **Same Recurring Residents · Vastly Randomized Layouts** across Seeds & Loops  
**Includes:** **4 Smaller Side Towns** · **7 Friendly Frontier Camps** · **7 Enemy Camps & Fortified Holds** (heavily clustered around `G-A`, `G-B`, `G-C`)  
**Status:** Locked Blueprint (Pre-Production)

---

## 1. ACT I WORLD SCALE & LAYOUT PHILOSOPHY (*"THE HUGE BASIN"*)

Act I is not a small hub with three hallway spokes—it is a **sweeping subterranean region** designed to feel genuinely vast right from your first walk off the *Geode-Hearth* bridge:

* **Target Map Dimensions (Godot 4 `VoxelLodTerrain`):**
  * **`2.4 km × 2.4 km` playable canyon floor & cliff terraces** (plus deep distant parallax rings to `~4.5 km` showing broken aqueducts, waterfalls, and receding chasm walls).
  * **Zone Ring Hierarchy:**
    * **Center Core (`0–350 m`):** **Geode-Hearth** (fixed recognizable silhouette across Acts & Loops) + warm lantern approach bridges.
    * **Inner Crossroads (`350–900 m`):** Broad caravan trails, **Way-Lantern Pylons**, benign herds (*Lantern-Moths*, *Geode-Beetles*, *Weir-Striders*), and **early friendly field camps**.
    * **Mid-Frontier Settlements (`900–1,600 m`):** The **4 Smaller Side Towns** nestled into distinct subterranean biomes—layouts randomize dramatically per Seed while their **core residents stay constant**.
    * **Outer Gate Rings (`1,400–2,300 m`):** The **3 Initial Dungeon Entrances (`G-A`, `G-B`, `G-C`)** surrounded by **high-density enemy camps and fortified holds**, plus reserved empty landmark sockets for Loop 2+/3+ gates and *Time-Echo Ruins*.
* **How Towns Stay Fresh Across Replays:**
  * Every side town stores **3–4 distinct architectural layout skeletons** (plus modular *Environmental Accent Packs*: cyan mushrooms, amethyst geodes, golden spires/seafoam crystals, copper steam grates).
  * **Same Souls, New Streets:** Residents like `Myra Moss-Thumb`, `Kaelen Coal-Hand`, `Toby Reed`, and **`Maren Silt-Weaver`** (*new Silt-Cross lead!*) keep their exact personalities, voices, and Loop 2+ déjà vu memory—even when the bridges, stairs, and rooftops around them rearrange completely every Seed.

---

## 2. THE 4 SMALLER ACT I SIDE TOWNS (FIXED RESIDENTS, RANDOMIZED LAYOUTS)

| Side Town | Biome & Role | Constant Core Residents | Layout Morph Variations (Per Seed) | Key Gameplay Unlocks |
| :--- | :--- | :--- | :--- | :--- |
| **1. Spore-Mire** *(Fungal Hollow)* | Glowing cyan mushroom-cap cottages, damp pools, herb terraces & leaking blue coolant root | **Myra Moss-Thumb** *(Botanist, Soul-Thread)* · **Bramble** *(shroom-stew apprentice)* · **Nessa Sporesight** *(dye mixer)* | **A.** *Suspension Canopy* (rope bridges linking high giant caps) · **B.** *Sinkhole Ring* (spiral steps into a glowing pool) · **C.** *Cascade Amphitheater* (mushroom shelves flanking twin waterfalls) | Rare cooking herbs, **Dye Vials**, planter boxes, *Spore-Cap Stew* recipe, *"Blinking Root"* coolant arc |
| **2. Cinder-Shelf** *(Quarry Cliff)* | Volcanic basalt ledges over magma seams, steam vents, mine-cart trestles & hidden titanium bulkhead | **Kaelen Coal-Hand** *(Engineer, Soul-Thread)* · **Drog Iron-Knuckle** *(hauler)* · **Tamsin Spark** *(winch & fuse tinker)* | **A.** *Split-Ravine Trestles* (iron catwalks spanning lava fissures) · **B.** *Vertical Mine-Tower* (stacked elevator platforms) · **C.** *Basalt Ring Forge* (circular quarry rim around a molten pit) | Heavy ores, **Socket Bench satellite**, **Drill-Tank treads**, **Subspace Strap (+2 slots)**, *"The Flat Wall"* arc |
| **3. Glass-Weir** *(Sunken Aqueduct)* | Flooded reservoir, giant quartz pillars, wooden weir piers & submerged skyscraper antenna | **Toby Reed** *(Ferryman, Soul-Thread)* · **OpalNet** *(elder weir angler)* · **Pip-Junior** *(Toby's tame Silt-Turtle)* | **A.** *Twin Aqueduct Causeway* (long parallel stone arches) · **B.** *Flooded Atoll* (ring of wooden stilts around a sunken bell) · **C.** *Tilted Step-Well* (diagonal sunken ruins plunging into deep teal water) | **Weir-Fishing**, **Hydro-Seal Charm**, early **Data-Cube Shards**, water-resist gear, *"The Sunken Bell"* arc |
| **4. Silt-Cross** *(NEW · Caravan Bridge-Hub)* | Multi-deck market town built directly onto giant stone-and-timber chasm bridges; crossroads for all side-town wagons | **Maren Silt-Weaver** *(Caravan Master & Loom-Keeper)* · **Jorik Bell** *(Contract Board runner)* · **Saffron's rotating pack-lizard** *(traveling cart)* · **Lady Vespera** *(pop-up tent)* | **A.** *Triple-Arch Deck* (3 stacked market bridges over rushing mist) · **B.** *Rope-Market Web* (hanging awning stalls between cliff piers) · **C.** *Flooded Step-Cross* (shallow wading plaza intersecting four canyon roads) | **Fast-Travel Way-Lantern Pylon Hub**, **Flagon Contract Board** outpost, **Mount/Pack-Lizard** gear, early **Charm & Ring** trader |

---

## 3. THE 7 FRIENDLY & NEUTRAL FRONTIER CAMPS (5–8 TARGET)

Small, warm, fast-to-discover pockets of safety scattered across the huge basin. Their tent clusters, rock overhangs, and accent props shift position slightly per Seed while keeping recognizable camp keepers:

| Camp # | Name | Region / Distance | Resident Keeper(s) | Facilities & Gameplay Purpose | Seed Variation Twist |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FC-1** | **Glow-Trail Waystation** | Inner Road *(380 m)* | **Hobb the Lantern-Bearer** | Safe campfire (`Let It Cool` cap), basic road hints, **Way-Lantern** anchor | Shifts from covered rock alcove to wooden pergola deck |
| **FC-2** | **Lantern-Moth Apiary** | Godray Meadow *(620 m)* | **Kiki Bright-Net** | Benign *Lantern-Moth* farm, silk & **Dye Vial** trades, calm resting bench | Hive racks hang from stone arches *or* giant amber spires |
| **FC-3** | **Trestle Survey Post** | Near **G-A · Basalt Maw** *(1,420 m)* | **Foreman Rill** *(Kaelen's scout)* | Field repair anvil, mining tip-sheet, quick rally point before **G-A** | Adds rail crane or canvas wind-break depending on Loop weather |
| **FC-4** | **Weir Angler's Pier** | Near **G-B · Sunken Weir** *(1,480 m)* | **Old Sal** *(Toby's mentor)* | Weir fishing spot, bait bucket, rowboat ferry shortcut back to *Glass-Weir* | Rotates pier angle & lantern color across *Monsoon* Seeds |
| **FC-5** | **Moss-Planter Hollow** | Between *Spore-Mire* & *Silt-Cross* | **Linnea Root** *(Myra's cousin)* | Player-usable **herb & spore planter beds**, recipe slip rumors, water trough | Terraced mud boxes *or* hollow log planters |
| **FC-6** | **Steam-Vent Tinker Bivouac** | High Cinder Ridge *(1,150 m)* | **Gears & Pip-Tink** | Portable gem **3-to-1 merge**, minor **Implant Tuning** check, steam kettle | Vents blow golden steam or cyan leak-mist on Loop 2+ |
| **FC-7** | **Bulkhead Watch Post** | Outer Rim near **G-C · Vault** *(1,920 m)* | **Scribe Penn** *(Orin's student)* | Appraises *Unidentified* slips, sells **Chalk-Seal** rumor notes, watches **G-C** | **Loop 2+:** Neat white chalk marks appear silently outside the tent overnight |

---

## 4. THE 7 ENEMY CAMPS & FORTIFIED HOLDS (DENSE AROUND `G-A`, `G-B`, `G-C`)

Enemy camps scale dynamically with **Seed Loop + Displaced Weather**, growing **noticeably denser and better-fortified as you close in on the 3 dungeon gates**:

| Hold # | Name | Threat Ring & Gate Tie | Enemy Garrison (Act I Bestiary) | Architecture & Telegraph | Loot & Tactical Payoff |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **EH-1** | **Outer Ambush Pocket** | Mid-Wilds Road *(760 m)* | `Basalt Stalkers` + 1 Alpha | Low rock shelf, charred bone ring, amber crack glow | Early *Raw Cave-Meat*, *Charred Hide*, *Heavy* prefix weapons |
| **EH-2** | **Iron-Rail Gnawer Pit** | **G-A Ring · Basalt Maw** *(1,520 m)* | `Rail-Burrowers` (dense) + `Stalkers` | Collapsed iron tracks, gravel eruption mounds, warning whistle | *Rusted Rivets*, *Iron Ore*, *...of the Delver* tools & rings |
| **EH-3** | **Quarry Barricade Hold** | **G-A Gatehouse Approach** *(1,690 m)* | `Shard-Mantis` + `Rail-Burrower` + `Stalker` Pack | Timber spike wall, ore-cart choke, elevated crystal archers | High-tier mining chest, **Facet (Diamond) Gems**, **G-A** key modifier shards |
| **EH-4** | **Cap-Rot Thicket** | **G-B Ring · Sunken Weir** *(1,560 m)* | `Spore-Hulks` (x2) + wild hazards | Bloated fungal domes venting toxic teal haze, slick wet stone | *Volatile Spores*, *Bark-Plate*, **Cabochon (Circle) Gems**, *Cursed* items |
| **EH-5** | **Moss-Guard Causeway** | **G-B Mid-Approach** *(1,650 m)* | `Ruin-Sentinels` + `Shard-Mantis` | Cracked ancient bridge guarded by amber-eyed stone halberdiers | *Ancient Brass*, *Chrono-Shards*, *Unidentified* magic/relic rolls |
| **EH-6** | **Flooded Shrine Bastion** | **G-B Gatehouse Stronghold** *(1,790 m)* | Elite `Spore-Hulk` + `Ruin-Sentinel` Warden | Half-submerged ring wall, glowing water altar, braziers | **Guaranteed Magic+ Chest**, **Torn Recipe Slips**, *Spore/Water* charms |
| **EH-7** | **Coolant-Leak Perimeter** | **G-C Gatehouse Stronghold** *(2,080 m)* | `Leak-Wraiths` + `Ruin-Sentinels` *(spikes Loop 2+)* | Cracked cathedral rubble welded with rusted steel & gushing cyan pipes | *Coolant Vials*, **Hex (Hexagon) Gems**, **Body Implant cores**, high *Unique* odds |

### Density & Scaling Rules Across Loops
* **Distance-From-Home Gradient:** Safe ambient critters dominate near *Geode-Hearth* (`0–500 m`); patrols mix across the crossroads (`500–1,400 m`); **fortified enemy holds cluster tightly inside the final `350 m` ring around `G-A`, `G-B`, and `G-C`**.
* **Dynamic Control (Living World):** Clearing an enemy hold temporarily opens a **safe shortcut brazier / fast-line** to that dungeon gate for the current excursion and raises **Settlement Standing** at the nearest side town.
* **Loop 2+ Weather Mutation:** During *Misplaced Monsoon*, **Cap-Rot Thicket (EH-4)** expands mist radius; during *Static Tempest* (Loop 3+), **Coolant-Leak Perimeter (EH-7)** spawns extra *Leak-Wraiths* and *Architect-marked* white-framed loot crates.

---

## 5. GODOT 4 WORLD-STITCHING NOTES
* **`FrontierRegionGenerator` (Seed-Driven):** Places `Geode-Hearth` at `(0, 0)`, rolls angular sector assignments for the **4 Side Towns** (`Spore-Mire`, `Cinder-Shelf`, `Glass-Weir`, `Silt-Cross`), drops **3 Dungeon Gate rings** (`G-A`, `G-B`, `G-C`) along outer quadrants, then scatters **7 Friendly Camps** on sightline ridges and **7 Enemy Holds** weighted inversely by distance to `G-A/G-B/G-C`.
* **Constant Residents via `ResidentProfile` (`.tres`):** Each NPC (`Myra`, `Kaelen`, `Toby`, `Maren`, camp keepers) spawns cleanly at their town/camp's tagged marker node regardless of which layout morph (`A/B/C`) rolled for that Seed.
* **Reserved Expansion Sockets:** Outer corners keep `6–8` blank monumental sockets ready for **Loop 2+/3+ additional towns, camps, dungeon gates, and *Time-Echo Ruin* anomalies**.
