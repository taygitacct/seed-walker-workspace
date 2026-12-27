# PROJECT: SEED-WALKER — HEALING, RESOURCES, COOKING & RNG SCALING

**Document Type:** Resource Architecture, Field Flasks, Cooking Process, RNG Recipes & Living Town Scaling  
**Core Resources:** **4 Separated Pools** — Health (`HP`) · **Mana** · **Stamina** · **Chrono-Charge**  
**Cooking Rule:** *"Let It Cool"* *(Fast Default)* vs. *"Lock In"* *(Timing Beat)* · **Wilds = Basic Cap / Town Kitchen = Full RNG Tiers**  
**Seed Migration Rule:** **Recipes Persist Permanently** (Knowledge) · **Ingredients, Meals & Cooking Pots Must Be Packed**  
**Status:** Locked Blueprint (Pre-Production)

---

## 1. SEPARATED 4-RESOURCE ARCHITECTURE (ANTI-EXPLOIT BALANCE)

To give players sharper **build ownership** and prevent a single item, perk, or affix combo from breaking every ability simultaneously, *Seed-Walker* keeps its four combat resources strictly **separate**, each scaling on its own **sub-linear curve**:

| Resource | Primary Use | Primary Recovery | Why It Stays Separate |
| :--- | :--- | :--- | :--- |
| **Health (`HP`)** | Survivability & taking telegraphed hits | Safe hubs, refillable **Field Flask**, cooked meal HoTs, `of the Leech` affixes | Prevents infinite tank-casting loops from one mana/chrono regen trinket. |
| **Mana** | Spells, *Crystal Focus / Staff* arts, healing charms & elemental skills | Mana tonics, herbal/crystal teas, safe hubs, dedicated Mana affixes | Lets caster/hybrid builds invest intentionally without draining dodge or time-freeze energy. |
| **Stamina** | Dodge-rolls, heavy melee cleaves, sprints, mining rhythm | Fast natural regen, hearty meals (*Glow-Cap Stew*), humid cavern drift | Keeps positioning and melee tempo readable regardless of spell or Era-Shift gear. |
| **Chrono-Charge** | **Chrono-Pause** beats, **Era-Shift** pulses, **P.I.P.** tactical commands | Perfect interrupts/dodges, Action-Aim weak-point hits, rare *Chrono* brews | Isolates time-manipulation balance—especially critical in Loop 4+ **Architect** encounters. |

---

## 2. HEALING & RECOVERY CHANNELS

* **Safe-Zone Rest:** *The Amber / Neon / Zero-G Flagon*, Inns, and dungeon sanctuary hearths restore **HP** and **Mana** smoothly (and top off your **Field Flask** charges).
* **Refillable Field Flask (Burst Combat Heal):** Belt flask carrying limited charges for snappy mid-fight HP recovery. Across Loops, **RNG flask charms** and alchemist upgrades unlock alternate behaviors (*Quick Burst*, *Regen Mist*, *Cursed-Debuff Cleanse*, or *Mana Splash*).
* **Cooked Meals (Long Sustain + Buffs):** Stews, buns, brews, and noodles provide **regen-over-time + long stat buffs** (HP/Mana/Stamina regen, mining speed, *Chrono* efficiency, weather/glitch resist, loot luck) built for dungeon prep rather than frantic pause-eating.
* **Active Combat Sustain:** Perfect dodges/interrupts refund **Chrono-Charge**, `of the Leech` heals a fraction per defeated enemy, and P.I.P. emergency shields cover tight *Apex* mistakes.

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
| **Culinary Mastery XP & Level** | **Yes — Always** *(No Level Cap)* | Sub-linear growth gently raises RNG roll floors, ingredient efficiency, and Flask synergy without Superman bloat. |
| **Raw Ingredients & Rare Spices** | **No** *(Pack to Keep)* | Must be refarmed each Seed unless carried in your **Active Backpack** or compressed inside a **Data-Cube**. |
| **Cooked Meals & Tonics** | **No** *(Pack to Keep)* | Consume on the run or reserve precious backpack slots before the 60-second escape countdown. |
| **Cooking Pots & Hearth Gear** | **No** *(Pack to Keep)* | High-tier pots (e.g., *Vintage Brass Cauldron*, *Thermal Clay Pot*, *Prism Infuser*) reset unless carried—creating real packing choices! |

---

## 5. LIVING TOWN & NPC SCALING (THE WORLD GROWS WITH YOU)

Across repeated Loops, **not only enemies scale**—your hubs, NPCs, and economy grow right alongside your Mastery:
* **Evolving Vendor Stock (RNG Per Seed & Loop):** `Saffron`, `Bram`, `Myra`, and their Act II/III counterparts refresh seed-driven shelves scaled by **Loop count + Mastery**, stocking wilder RNG spice packets, Flask charms, Cooking Pots, and mystery recipe slips.
* **Town Feel & Living Décor:** Higher **Culinary & Craft Mastery** visibly enriches *The Amber Flagon*'s hearth board, simmering cauldron glow, bustling crowd chatter, and *Soul-Thread* déjà vu lines recognizing your signature dishes.
* **Sub-Linear Anti-Superman Cap:** Cooked buffs, Flask scaling, and RNG vendor gear follow the same **logarithmic tapering** as Weapon Mastery so Loop 25 meals feel thrilling and worthwhile without turning dungeons trivial.

---

## 6. GODOT 4 IMPLEMENTATION NOTES

* **`ResourcePool` Component:** Tracks `hp`, `mana`, `stamina`, and `chrono_charge` as four independent signals/curves on both hero and enemies.
* **`CookingStation` Scene Flag:** Tags hearths as `WILDS_CAMP` (hard-caps output to `Plain`/`Hearty`, `×1` yield, `Let It Cool` only) or `TOWN_KITCHEN` (enables equipped `CookingPot` resource, full RNG tiers, and `"Lock In"` rhythm cue synced to the `Ambience`/`Music` beat).
* **`RecipeKnowledge` inside `meta_save.json`:** Stores unlocked recipe IDs and unlimited Culinary Mastery XP/level, while ingredients, meals, and `CookingPot` items remain in `seed_save.json` / Active Backpack carryover.
* **`HubStateManager` Vendor Seeder:** Uses `(seed_id, loop_count, culinary_mastery, craft_mastery)` to generate fresh RNG spice shelves, cooking pots, and Flagon board specials every Loop.
