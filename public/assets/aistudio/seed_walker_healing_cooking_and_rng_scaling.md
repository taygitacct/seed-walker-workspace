# PROJECT: SEED-WALKER — HEALING, RESOURCES, COOKING & RNG SCALING

**Document Type:** Resource Architecture, Hearth-Spool Recovery, Cooking Process, RNG Recipes & Living Town Scaling  
**Core Resources:** **4 Separated Pools** — Health (`HP`) · **Mana** · **Stamina** · **Chrono-Charge**  
**Cooking Rule:** *"Let It Cool"* *(Fast Default)* vs. *"Lock In"* *(Timing Beat)* · **Wilds = Basic Cap / Town Kitchen = Full RNG Tiers**  
**Seed Migration Rule:** **Recipes Persist Permanently** (Knowledge) · **Ingredients, Meals & Cooking Pots Must Be Packed**  
**Status:** Locked Blueprint (Pre-Production)

---

## 1. SEPARATED 4-RESOURCE ARCHITECTURE (ANTI-EXPLOIT BALANCE)

To give players sharper **build ownership** and prevent a single item, perk, or affix combo from breaking every ability simultaneously, *Seed-Walker* keeps its four combat resources strictly **separate**, each scaling on its own **sub-linear curve**:

| Resource | Primary Use | Primary Recovery | Why It Stays Separate |
| :--- | :--- | :--- | :--- |
| **Health (`HP`)** | Survivability & taking telegraphed hits | Safe hubs, **Hearth-Spool** burst *Draw*, cooked meal HoTs, `of the Leech` affixes | Prevents infinite tank-casting loops from one mana/chrono regen trinket. |
| **Mana** | Spells, *Crystal Focus / Staff* arts, healing charms & elemental skills | Mana tonics, herbal/crystal teas, safe hubs, dedicated Mana affixes | Lets caster/hybrid builds invest intentionally without draining dodge or time-freeze energy. |
| **Stamina** | Dodge-rolls, heavy melee cleaves, sprints, mining rhythm | Fast natural regen, hearty meals (*Glow-Cap Stew*), humid cavern drift | Keeps positioning and melee tempo readable regardless of spell or Era-Shift gear. |
| **Chrono-Charge** | **Chrono-Pause** beats, **Era-Shift** pulses, **P.I.P.** tactical commands | Perfect interrupts/dodges, Action-Aim weak-point hits, rare *Chrono* brews | Isolates time-manipulation balance—especially critical in Loop 4+ **Architect** encounters. |

---

## 2. HEALING & RECOVERY CHANNELS

* **Safe-Zone Rest:** *The Amber / Neon / Zero-G Flagon*, Inns, and dungeon sanctuary hearths restore **HP** and **Mana** smoothly—and **rewind** all spent **Hearth-Spool** **Winds** while warming your active **Tin Blend**.
* **Hearth-Spool (Burst Combat Recovery):** A pocket-sized **brass herb-and-ember tin wound onto a retractable quartz-wire spool** clipped to your belt (subtly tethered to **P.I.P.**'s lantern glow). Thumb the lid and pull a **Draw**—releasing a crisp burst of warm vapor and golden light for snappy mid-fight HP recovery with no slow drinking pause. Holds limited **Winds** (`3–5` stored pulses).
  * **Field Momentum Rewind:** Beyond full hearth rewinds, mining *Sun-Ore* / cracked geodes, clearing an enemy hold brazier, or landing clean telegraph interrupts fills a separate **Spool Tension** gauge that winds back `+1` partial tick in the field—kept strictly independent from **Chrono-Charge**.
  * **Tin Blends (Modifier Slots):** Across Loops, **Culinary Mastery**, town vendors, and dungeon drops unlock swappable **Tin Blends** (*Quick Pulse*, *Hearth Vapor*, *Salt Cleanse*, *Mint Spark*) to tune what each **Draw** releases.
  * **Audio & Foley Cue:** Act I plays a soft brass lid *tink*, wooden ratchet *whirr*, and warm steam exhale—hinting at clean metallic *Sector 01* ticks inside *Sub-Level B* (`G-C`) and Loop 2+ before shifting into coil-snaps (*Act II*) and glass chimes (*Act III*).
* **Cooked Meals (Long Sustain + Buffs):** Stews, buns, brews, and noodles provide **regen-over-time + long stat buffs** (HP/Mana/Stamina regen, mining speed, *Chrono* efficiency, weather/glitch resist, loot luck) built for dungeon prep rather than frantic pause-eating.
* **Active Combat Sustain:** Perfect dodges/interrupts refund **Chrono-Charge**, `of the Leech` heals a fraction per defeated enemy, and P.I.P. emergency shields cover tight *Apex* mistakes.

### Hearth-Spool Era Evolution (Acts I → II → III)
| Era / Act | Name | Physical Form & Flavor | Action | Stored Unit | Modifier Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Act I: Underworld** *(Fantasy)* | **Hearth-Spool** | Brass herb-tin & quartz-wire wind-up reel packed with spore-mint & ember-honey paste | **Draw** | **Winds** | **Tin Blends** |
| **Act II: Overworld** *(Reality-Fiction)* | **Mint-Coil** | Scuffed pocket steel case with retractable heat-coil & street-spice pods | **Snap-Draw** | **Winds** | **Spice Pods** |
| **Act III: Moon** *(Sci-Fi)* | **Pulse-Tin** | Matte-white ceramic vapor-cell on a tri-circle magnetic rewind reel | **Pulse-Draw** | **Cycles** | **Vapor Cores** |

---

## 3. COOKING PROCESS: *"LET IT COOL"* VS. *"LOCK IN"* & TOWN VS. WILDS

### Two Cooking Choices (Fast When Busy, Tactile When Chasing Greatness)
* **"Let It Cool" *(Default / Instant)*:** One tap finishes the dish immediately with reliable **baseline stats** and **standard yield** (`×1`). Zero minigame friction when stocking up quickly.
* **"Lock In" *(Optional Timing Beat)*:** Follow the simmering heat/bubble cue (synced to the warm hearth/lute audio!) to hit a **Perfect Lock In**—unlocking:
  * Higher **RNG Quality Tier** roll potential (*Hearty → Vintage → Relic → Sovereign*)
  * **Bonus yield quantity** (`+1` to `+2` extra servings)
  * Higher odds of rolling **bonus RNG meal affixes** or **saving a rare ingredient**

### Wilds Campfire vs. Town Kitchen (Why Returning Home Matters)
| Setting | Allowed Quality Ceiling | Max Yield | Methods Available | Cooking Gear |
| :--- | :--- | :--- | :--- | :--- |
| **Wilds Campfire / Portable Kit** | **Capped at Basic (`Plain` / `Hearty`)** | Standard (`×1`) | *Let It Cool* *(fast road rations only)* | Basic skillet/tin only |
| **Town Kitchen / Flagon Hearth / Inn Stove** | **Full RNG Tiers (`Plain → Sovereign`)** | Standard + **Bonus Servings** | *Let It Cool* **or** *"Lock In"* | Equips **Cooking Pots** & upgraded hearths |

---

## 4. ACQUIRING RECIPES, RNG SCALING & SEED MIGRATION CARRYOVER

### Recipe Discovery & Dungeon RNG
* **Starter Basics:** Humble core meals sold by `Saffron the Peddler` → `Safira Chen` → `The Curator`.
* **Dungeon RNG Drops:** Stronger and weirder recipes drop inside **cracked secret walls**, *White-Framed* chests, elite packs (*Spore-Hulk*, *Ruin-Sentinel*, *Leak-Wraith*), and **Loop 2+ Displaced Weather** anomalies (*Monsoon*-bloom caps, *Static Tempest* berries).
* **Unidentified Recipe Slips:** Rare scrolls drop **Unidentified** (*Torn Recipe Slip*) until scanned by **P.I.P.** or appraised by `Old Man Orin` → `O. Rinn` → `Archivist Zero`—matching *Diablo 1* itemization.
* **RNG Affixes on Every Cooked Meal:** Dishes roll **Quality Tier** + **1–2 bonus traits** scaled sub-linearly with **Culinary Mastery + Seed Loop** (including **Volatile / Spicy** tradeoffs like `+25% Crit, −10% Max HP`).

### Unlimited Culinary Mastery & Carryover Rules
| Category | Persists Across Seed Migration? | Storage / Scaling Notes |
| :--- | :--- | :--- |
| **Learned Recipes** | **Yes — Always** *(Player Knowledge)* | Saved in `meta_save.json`. Unlock once, know forever across endless Loops. |
| **Culinary Mastery XP & Level** | **Yes — Always** *(No Level Cap)* | Sub-linear growth gently raises RNG roll floors, ingredient efficiency, and **Hearth-Spool** potency/blend synergy without Superman bloat. |
| **Raw Ingredients & Rare Spices** | **No** *(Pack to Keep)* | Must be refarmed each Seed unless carried in your **Active Backpack** or compressed inside a **Data-Cube**. |
| **Cooked Meals & Tonics** | **No** *(Pack to Keep)* | Consume on the run or reserve precious backpack slots before the 60-second escape countdown. |
| **Cooking Pots & Hearth Gear** | **No** *(Pack to Keep)* | High-tier pots (e.g., *Vintage Brass Cauldron*, *Thermal Clay Pot*, *Prism Infuser*) reset unless carried—creating real packing choices! |

---

## 5. LIVING TOWN & NPC SCALING (THE WORLD GROWS WITH YOU)

Across repeated Loops, **not only enemies scale**—your hubs, NPCs, and economy grow right alongside your Mastery:
* **Evolving Vendor Stock (RNG Per Seed & Loop):** `Saffron`, `Bram`, `Myra`, and their Act II/III counterparts refresh seed-driven shelves scaled by **Loop count + Mastery**, stocking wilder RNG spice packets, **Tin Blends**, Cooking Pots, and mystery recipe slips.
* **Town Feel & Living Décor:** Higher **Culinary & Craft Mastery** visibly enriches *The Amber Flagon*'s hearth board, simmering cauldron glow, bustling crowd chatter, and *Soul-Thread* déjà vu lines recognizing your signature dishes.
* **Sub-Linear Anti-Superman Cap:** Cooked buffs, **Hearth-Spool** scaling, and RNG vendor gear follow the same **logarithmic tapering** as Weapon Mastery so Loop 25 meals feel thrilling and worthwhile without turning dungeons trivial.

---

## 6. GODOT 4 IMPLEMENTATION NOTES

* **`ResourcePool` Component:** Tracks `hp`, `mana`, `stamina`, and `chrono_charge` as four independent signals/curves on both hero and enemies.
* **`HearthSpoolComponent` & `TinBlendResource`:** Tracks remaining **Winds**, equipped **Tin Blend** modifier, and a separate `spool_tension` tick signal filled by mining *Sun-Ore*/geodes, clearing enemy holds, or clean interrupts—never reading or mutating `chrono_charge`.
* **`CookingStation` Scene Flag:** Tags hearths as `WILDS_CAMP` (hard-caps output to `Plain`/`Hearty`, `×1` yield, `Let It Cool` only) or `TOWN_KITCHEN` (enables equipped `CookingPot` resource, full RNG tiers, **Tin Blend** refreshes, and `"Lock In"` rhythm cue synced to the `Ambience`/`Music` beat).
* **`RecipeKnowledge` inside `meta_save.json`:** Stores unlocked recipe IDs, discovered **Tin Blends**, and unlimited Culinary Mastery XP/level, while ingredients, meals, and `CookingPot` items remain in `seed_save.json` / Active Backpack carryover.
* **`HubStateManager` Vendor Seeder:** Uses `(seed_id, loop_count, culinary_mastery, craft_mastery)` to generate fresh RNG spice shelves, **Tin Blends**, cooking pots, and Flagon board specials every Loop.
