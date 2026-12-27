# PROJECT: SEED-WALKER — PLAYER HOUSING & EXPANDED PET SYSTEM (FUTURE PLAN)

**Document Type:** Post-Core Expansion Blueprint *(Future Plan — Unlocks Loop 3+)*  
**Core Unlock Trigger:** Opens automatically after **2–3 completed playthroughs (Seed Migrations)**, preserving Loop 1–2 pacing while opening an evergreen endgame sandbox  
**Design Goal:** Give **every surplus, junk, and low-value material** lasting crafting value through **Housing Itemization**, **Pet Gear & Care**, **Blueprint Persistence**, and **Living Homestead Synergy**  
**Status:** Future Expansion Plan (Pre-Production Backlog — Post-Act I/II/III Core)

---

## 1. WHY IT UNLOCKS AFTER LOOP 2–3 (PACING & NARRATIVE HOOK)

*Seed-Walker* intentionally keeps **Loop 1 (Discovery)** and **Loop 2 (Déjà Vu)** tight and readable—teaching mining, the **Hearth-Spool**, Era-Shifting, procedural dungeons, and the 60-second **Seed Migration** without dumping dozens of base-building menus on a fresh player.

Starting on **Loop 3+** (the same milestone where **tri-circle doors** awaken and *Calder Vail / The Architect* steps into view), **P.I.P.** decodes a stubborn anchor subroutine tucked inside the *Sector 01* wall seam and grants the player a **Pocket Homestead Key**:

* **The Pitch:** *"You've proven you can survive the reset. Now stop throwing everything away between Seeds—stake a claim, carve a home into the cliff, and bring the creatures you keep sparing along for the ride."*
* **Zero Bloat for First-Time Players:** Nothing about housing or menagerie care blocks completing Acts I–III on early Loops. Veterans returning for Loops 3, 5, 10, and 50+ gain an endlessly rewarding crafting sink, cozy creative loop, and deeper emotional attachment to the world.
* **Lore Tie-In (*The Anchor Terrace*):** Because the homestead sits tethered to a miniature **Way-Lantern / Anchor Pylon**, its **core room & saved Blueprint** survive *Seed Migration*—while un-anchored outer wings can still be swept into future Seeds as rare, visitable **Time-Echo Ruins**.

---

## 2. PLAYER HOUSING — *THE ANCHOR TERRACE*

A warm, modular, **always-instanced cliffside homestead** overlooking the active Act's main horizon—keeping the same expansive scale rule and lightweight, sun-diffused mood as *Geode-Hearth*, *New Babel*, and *Crater-01*.

### Era-Shift Homestead Skins (Same Blueprint, New Atmosphere)
| Act / Era | Homestead Setting | Signature Visuals & Horizon | Ambient Sound Cue |
| :--- | :--- | :--- | :--- |
| **Act I: Underworld** *(Past / Fantasy)* | **Cliffside Geode Terrace** | Stone-and-timber terraced ledge carved into dark basalt, cyan mushroom planter boxes, woven rugs, brass lanterns, cascading canyon waterfalls & golden cloud-ceiling godrays | Crackling hearth, wooden wind-chime, distant river weir |
| **Act II: Overworld** *(Present / Reality-Fiction)* | **Canopy Rooftop Loft** | Sun-bleached timber deck bolted onto brushed steel, glass greenhouse awning, warm paper lanterns meeting neon-cyan city haze | Muffled avenue rain, lo-fi radio playing the 4-note motif |
| **Act III: Moon** *(Future / Sci-Fi)* | **Pressurized Habitat Deck** | Matte-white terraced bay framed by brass trim, curved viewport overlooking blue Earth, suspended low-G moss planters | Soft air-circulation hum, glass celesta chimes |

### Modular Room & Deck Archetypes
* **Upper Sleeping Loft:** Bed, warm rugs, bedside lantern, wardrobe mannequin (*AQ3D*-style Quick-Outfit Presets), and **Dream Snapshot Frame** displaying captured *P.I.P. Codex* moments.
* **Open Hearth Courtyard (Town-Tier Kitchen):** Counts as a **`TOWN_KITCHEN`** station once upgraded—unlocking `"Lock In"` cooking, equipped **Cooking Pots**, **Tin Blend** refreshes for your **Hearth-Spool**, and full RNG meal quality tiers at home.
* **Trophy & Relic Wall:** Mount boss skulls/crests (*Core-Wyrm*, *Leviathan-09*, *Echo-Vex*), rare *Unique* weapons, and discovered *Architect* chalk-seal rubbings.
* **Workshop & Loom Alcove:** Houses the **Kiln & Loom Bench**, **Dye Vat**, **Socket/Merge Satellite**, and **Material Press** for packing **Data-Cubes** neatly before Act III.
* **Planter Terraces:** Expandable herb & mushroom boxes (*Glow Mushroom*, *Ember-Beet*, *Cave Wheat*, *Rift-Kelp*) so cooking and **Tin Blend** farming stay cozy between dungeon dives.
* **Vehicle Display & Rig Pad:** Glass-railed cliff deck parking your active transformed form (*Drill-Tank* → *Hydro-Sub / Airship* → *Starfighter*) with quick cosmetic decal swaps.
* **Anchor Pylon Corner:** Shows your current **Seed Anchor Budget**, active **Homestead Standing**, and fast-travel link back to lit **Way-Lantern Pylons** across the `24 km` basin.

### Housing Itemization (Diablo 1 Meets Cozy Sandbox)
Furniture, lighting, rugs, frames, and garden beds aren't just static props—they carry **craftable & drop-rolled itemization** that stays **modest and cozy (never mandatory raw DPS!)**:
* **Rarity & Affix Tiers:**
  * *Plain (White):* Crafted starter timber, clay pots, woven mats. Clean comfort & style.
  * *Artisan / Magic (Blue):* Rolls **1–2 subtle Home Auras** (e.g., *Lantern of Quiet Rest*: `+8% Hearth-Spool Rewind speed at home`, *Woven Runner of Dry Steps*: *dries Monsoon dampness faster*).
  * *Cursed / Volatile (Crimson):* Dramatic, moody dungeon pieces (*Flickering Bulkhead Lamp*, *Spore-Veined Mirror*)—strong rare odds boost or **Static** aesthetic **paired with +1 Homestead Resonance**, drawing extra curiosity from *Calder Vail* on Loop 4+.
  * *Unique (Gold) & Sovereign (Prismatic):* Boss-dropped centerpiece heirlooms (*Toby's Brass Harbor Bell*, *Vespera's Velvet Loom*, *Tri-Circle Hanging Astrolabe*) that unlock tiny interactive animations, special NPC visits, or music-stem harmonies!
* **NPC Houseguests (*Free Guy* / *Terraria* Heart):** Placing an NPC's favored room prop or meal on your counter invites *Soul-Thread* visitors (`Bram`, `Saffron`, `Myra`, `Kaelen`, `Toby`, `Lady Vespera`, `Maren`) to drop by after dim-glow shifts—trading rare blueprints, leaving thank-you notes, or reacting to your outfit and pets.

### Seed Migration Rules (Protecting Player Effort Without Breaking the Reset)
| Element | Survives Seed Migration? | Rule / Risk-Reward |
| :--- | :--- | :--- |
| **Core Anchor Terrace (`1` Main Room)** | **Yes — Always** *(Loop 3+)* | Preserved in `meta_save.json` around your **Anchor Pylon** so players never lose their signature home. |
| **Saved Blueprint Snapshots** | **Yes — Knowledge** | Stamp layouts via **P.I.P. Blueprint** so rebuilt wings snap back together cleanly once you gather fresh materials. |
| **Anchored Heirlooms (`3 → 8` slots)** | **Yes — Anchored Limit** | Lock favorite *Unique / Sovereign* furniture and trophies onto the **Anchor Pylon** (expands via *Kaelen* & Loop count). |
| **Extra Rooms, Overflow Crates & Raw Crops** | **No** *(Pack or Lose)* | Keeps Act III's 60-second escape countdown exciting—and **un-anchored wings can respawn as rare *Time-Echo Ruins*** in future Seeds! |

---

## 3. EXPANDED PET & MENAGERIE SYSTEM

**P.I.P. stays your irreplaceable narrative lead, scanner, and emotional anchor.** The expanded **Pet & Menagerie System** adds living, collectible subterranean (and Act II/III) companions housed across cliffside moss pens, water troughs, lantern perches, and a stone **Incubator Shrine**—turning the 6 benign creatures you meet in Act I into lifelong companions!

### The 6 Act I Benign Roster (Plus Hatchable Variants & Act II/III Echoes)
| Creature | Menagerie Habitat | Field Companion Role | Passive Utility *(Sub-Linear, Never Game-Breaking)* | Unique Homestead Duty |
| :--- | :--- | :--- | :--- | :--- |
| **Lantern-Moth** | Hanging brass-lantern roost | **Scout & Glow** | Gentle shoulder light radius boost; flutters toward nearby cracked walls & *Sun-Ore* | Pollinates planter terraces (`+crop growth`) & warms lantern aura |
| **Geode-Beetle** | Crystal-lined stone pen | **Pack-Mule / Mount** | Carries `+2 → +4` *material-only* saddlebag overflow slots; short rugged trot in wilds | Slowly condenses tiny *Crystal Honey* & *Geode Shard* geodes overnight |
| **Spore-Hound** | Soft glowing moss paddock | **Forager / Fetch** | Sniffs out buried herb beds, *Torn Recipe Slips*, and fetches loose ground coins/chips | Guards the terrace gate; greets visiting NPCs with bounce-puffs |
| **Weir-Strider** | Shallow tiled wading basin | **Alert / Angler Aid** | Chirps early warning ahead of ambush lungers (`Basalt Stalker`, `Leak-Wraith`); boosts *Weir-Fishing* bite rate | Drops periodic *Soft Plume* & keeps shallow pests out of crops |
| **Silt-Turtle** | Damp mossy trough terrace | **Hearth-Tender** | Carries a miniature brass shell-lantern offering a calm sit-rest buffer & mild damp/rain shelter | Condenses *Purified Cave Water* & gently warms **1 partial Hearth-Spool tick** while resting |
| **Pipe-Wisp** | Copper pipe-loop perch | **Tinker / Relic Sense** | Hums near hidden *Sector 01* leaks, pressure panels, and **Tri-Circle** clues | Tidies scrap into *Fine Brass* dust & plays tiny music-box chimes with *P.I.P.* |

* **Egg Incubation & Cross-Era Variants:** Rarely, wild benign packs, dungeon vaults, or **Loop 2+ Displaced Weather** storms (*Misplaced Monsoon*, *Static Tempest*) yield **Prismatic / Mossy / Static Eggs**. Hatching them in the homestead's **Stone Incubator Shrine** (warmed by *Sun-Ore* embers and ambient steam!) rolls **cosmetic color morphs**, **temperament quirks** (*Sleepy*, *Show-Off*, *Storm-Happy*), and occasional *Unbound* shimmer trails.
* **Pet Echoes Across Acts II & III:** Returning players find era-shifted counterparts or dress their Act I companions for the journey (*Alloy Beetle Rig*, *Neon-Cap Hound*, *Zero-G Lantern Moth*, *Orbital Wisp*)—matching the trilogy's visual rhyme without retiring your favorite pet.

### Pet Itemization & Gear Slots (`4` Lightweight Slots Per Active Pet)
Pets gain their own crisp, approachable **4-slot tack bench**—no spreadsheet overload, tons of crafting and *AQ3D*-style visual delight:
1. **Collar / Harness:** Jeweled bands, woven mushroom-fiber straps, brass buckles (*+Bond XP gain, +carry poise, visible on sprite*).
2. **Pack / Shell Mount:** Mini leather saddlebags (*Geode-Beetle*), brass shell-lantern (*Silt-Turtle*), messenger satchel (*Spore-Hound*).
3. **Hat / Flair Accessory:** Tiny woven sun hats, mushroom berets, glowing monocles, ribbon bows (*pure charm & NPC banter triggers!*).
4. **Toy / Comfort Charm:** Squeak-reed ball, brass rattle-bell, *Silk Filament* hammock charm (*raises **Pet Mood** for faster homestead yields & special idle animations*).

### Bond Levels & Anti-Superman Guardrails
* **No Combat Power Creep:** Pets are **utility, comfort, scouting, gathering, and style companions**—they **never** auto-clear dungeons or trivialize boss fights. (Even in hazard zones, pets duck back cleanly into a tiny shimmer tether next to P.I.P. instead of dying permanently!)
* **Sub-Linear Bond Curve:** Unlimited **Pet Bond XP** carries forward inside `meta_save.json`—higher Bond unlocks cute **tricks, custom emotes, outfit reactions, extra idle flourishes, and gently tapering utility bonuses** (`+12% → +28%` max range across dozens of Loops).
* **P.I.P. Remains #1:** Active pets banter non-verbally with **P.I.P.** (*Lantern-Moth* dances around P.I.P.'s halo; *Spore-Hound* tries to catch holographic map pings)—making the duo feel like a heartwarming animated movie!

---

## 4. MATERIAL REBIRTH MATRIX (*"EVERYTHING HAS VALUE NOW"*)

This is the core economic payoff of the future plan: **items that players previously vendored, ignored, or tossed when their Active Backpack filled up become prized ingredients** for building, decorating, dyeing, feeding, and outfitting the **Anchor Terrace** and **Menagerie**.

| Previously Low-Value / Surplus Material | Source (Act I Bestiary / World) | Old Value | New Housing Use | New Pet & Menagerie Use |
| :--- | :--- | :--- | :--- | :--- |
| **River Clay** | *Silt-Turtle*, shallow river weirs | Near-zero junk | Ceramic tiles, **Planter Boxes**, hearth bricks, *Kiln* pottery & mugs | Water troughs, mud-nest liners for the **Incubator Shrine** |
| **Soft Cap-Fiber** | *Spore-Hound*, wild cap thickets | Excess after starter cap | **Woven Rugs**, awning drapes, cozy bed quilts, ceiling hammocks | Soft paddock bedding, plush pet toys, mini hats & scarves |
| **Rusted Rivets** | *Rail-Burrower*, mine-cart crates | Scrap filler | Industrial railings, **Trestle Shelves**, trophy brackets, *Workshop* crates | Clasp hardware for **Saddles**, heavy-duty *Geode-Beetle* harnesses |
| **Silk Filament** | *Lantern-Moth*, *FC-2 Apiary* | Light wrap only | Fine curtains, lamp shades, **Dream Snapshot** cords, pennants | Embroidered pet ribbons, *Hammock Charms*, delicate collar lining |
| **Moss Pelt** | *Silt-Turtle*, wet cave shelves | Rarely crafted past Loop 1 | Damp-proof stone runners, insulated wall panels, *Terrace* turf | Lush **Menagerie pen carpets**, cozy sleep-mats for *Spore-Hounds* |
| **Soft Plume** | *Weir-Strider*, river banks | Basic fletching surplus | Feather pillows, display fans, wind-chimes, duster props | Playful wand toys, crest flair hats, warm *Incubator* down nesting |
| **Charred Hide** | *Basalt Stalker*, outer ambushes | Quickly outleveled leather | Stitched barstools, leather tool rolls, reinforced chest trim | Durable **Pack-Mule saddlebags**, collar straps, chew-knotted toys |
| **Glass Chitin** | *Shard-Mantis*, crystal ledges | Mid-tier drop excess | Prism window panes, display vitrines, **Glass-Railed Rig Deck** | Shimmering decorative visor charms & polished beetle shell-trim |
| **Thick Bark-Plate** | *Spore-Hulk*, *Cap-Rot Thicket* | Niche armor scrap | Carved timber beams, rustic door frames, fence posts, trellis arches | Sturdy **Menagerie pen fencing** & scratching posts |
| **Fine Brass Scrap** | *Pipe-Wisp*, salvage crates | Tiny coin resale | Hanging **Lantern frames**, pipe sconces, clockwork wall trims | Tiny shell-lanterns (*Silt-Turtle*), jingle collar bells, toy gears |
| **Static Spark** | *Pipe-Wisp*, *Loop 2+ storms* | Niche rune fuel | Faintly humming mood lamps, auto-dimming terrace switches | Incubator warm-up jolts (*hatches Static morph eggs!*), glowing toys |
| **Ancient Brass** | *Ruin-Sentinel*, *G-B/G-C* holds | Repair/vendor surplus | **Heirloom Trophy Pedestals**, grand *Anchor Pylon* inlays, clock faces | Ornate **Unique Pet Collars**, engraved bell medallions |
| **Weir Roe** | *Weir-Strider*, *Glass-Weir* fishing | Minor bait/snack | Aquarium / pond tank feed & decorative bottle jars | High-bond gourmet treats for *Weir-Strider* & *Silt-Turtle* |
| **Geode Shards** | *Geode-Beetle*, crystal mining | Excess once gem-merged | Mosaic wall inlays, glowing floor pebbles, lamp crystal cores | Sparkling mineral-lick blocks & shiny **Mood Treats** |
| **Volatile Spores** | *Spore-Hulk*, *Monsoon* events | Risky cooking junk | *Cursed/Moody* luminescent wallpaper, fog-jars for atmospheric rooms | Rare *Spore-Morph* incubation catalyst (glowing turquoise coats!) |
| **Coolant Vials** | *Leak-Wraith*, *Sub-Level B* | Rare niche drop | **Hidden-Tech Lamps**, humming server planters (*Act I→III tie-in*) | Unlocks *Glitch-Sheen* cosmetic hatchings & **Pipe-Wisp** upgrades |
| **Junk Gear / Torn Slips** | Procedural dungeons | Vendored for shards | Dismantle into **Artisan Frame Wood**, **Cloth Scraps**, & **Ink Dust** | Convert into **Pet Bandanas**, kennel rugs & training clickers |

---

## 5. NEW CRAFTING STATIONS & LIVING TOWN TIES

Introducing Housing & Pets adds **5 clean, tactile crafting stations** (placed at the Homestead *or* visited in *Geode-Hearth* / side towns on Loop 3+):
1. **Kiln & Loom Bench** *(Clay, Fiber, Silk, Moss)* — Fires tiles, planters, mugs, woven rugs, drapes, and bed quilts.
2. **Trophy & Frame Press** *(Rivets, Bark-Plate, Ancient Brass, Junk Gear)* — Turns boss drops, screenshots, and salvaged relics into mountable plaques, display pedestals, and **Blueprint Stamps**.
3. **Tack & Collar Table** *(Hide, Chitin, Brass Scrap, Silk)* — Crafts **4-slot pet gear**, miniature saddles, shell-lanterns, grooming brushes, and flair hats.
4. **Pet Treat Cauldron** *(Roe, Honey, Spores, Geode Shards, Cooking Extras)* — Turns surplus food & herbs into **Mood Treats**, *Bond Biscuits*, and *Coat-Shimmer Snacks* (using the same `"Let It Cool"` / `"Lock In"` rhythm!).
5. **Incubator Shrine** *(Clay, Plume, Static Spark, Volatile Spores, Coolant Vials)* — Cradles and hatches wild & *Displaced Weather* eggs, tuned by temperature and accent catalysts.

### Soul-Thread NPC Hooks (Loop 3+ Freshness)
* **Bram → Bridget → UNIT-88:** Forges heavy **Anchor Pylon** expansions & trophy ironwork.
* **Saffron → Safira → The Curator:** Adds a rotating *"Home & Hearth"* shelf stocked with rare rug patterns, dye jars, and **Pet Treat** spices.
* **Myra → Maya → M.Y.R.A.-04:** Guides *Planter Terraces*, **Lantern-Moth** pollination, and *Spore-Morph* hatchings.
* **Kaelen → Kade → Cmdr. Vance:** Expands the **Anchor Slot Budget** (`3 → 8` heirlooms) and builds the glass-railed **Vehicle Display Deck**.
* **Toby → Tobias → Nav-Bot T0-B1:** Trades *Weir-Fishing* pond props, *Silt-Turtle* shell-lantern trims, and rare *Sunken Bell* heirlooms.
* **Lady Vespera → Vespera Lux → Archon of Style:** Grades your **Homestead + Pet Combo Look**, unlocking vanity pet-hat dyes and seasonal showcase titles!
* **Maren Silt-Weaver (*Silt-Cross*):** Hosts rotating caravan **Blueprint Exchanges** and *Pack-Lizard* vs. *Geode-Beetle* saddle races!

---

## 6. BALANCE GUARDRAILS & ANTI-SUPERMAN CHECKS

* **Cozy Utility > Mandatory Power:** Homestead auras cap gently (e.g., `+6% to +12%` convenience perks like crop speed, **Hearth-Spool** rewind polish, or rest warmth) so players who *love* decorating feel rewarded without forcing non-builders to decorate for boss DPS.
* **Homestead Resonance Load:** Placing *Cursed / Volatile* or *Architect-touched* items inside your terrace gently raises **Home Resonance**—creating eerie lighting quirks, chalk marks on your porch overnight, or rare *Static* egg spawns on Loop 4+.
* **Clean Storage Separation:** Materials used directly inside the Homestead craft cleanly from a dedicated **Homestead Shed** (capped per tier, **does not** break the Act III **Active Backpack** rule—only **Anchored Heirlooms** and **Blueprints** bypass Seed Migration!).
* **Lightweight Visual Discipline:** Homestead outfits, rugs, and pet hats stay faithful to *Seed-Walker*'s breathable, warm-weather, sun-diffused voxel aesthetic—zero clutter, readable silhouettes at every camera angle.

---

## 7. GODOT 4 FUTURE IMPLEMENTATION NOTES

* **`HomesteadScene` (Instanced `Node3D`):** Loaded via the **Anchor Pylon** or *Silt-Cross* fast-travel menu; swaps sky/horizon/weather shader packs to match the active Act (`UNDERWORLD_GEODE`, `OVERWORLD_CANOPY`, `MOON_HABITAT`).
* **`HomesteadGrid` & `BlueprintSnapshot` (`.tres` / JSON):** Stores lightweight grid coordinates `(cell, rot, item_id, rarity_affixes)` inside `meta_save.json` (for the Core Anchor Terrace + Anchored Heirlooms) while dumping un-anchored overflow wings into an optional **Time-Echo Ruin** pool for future Seeds.
* **`PetMenagerieManager` (`Autoload`):** Tracks unlocked species, incubated eggs, **4-slot `PetGear`**, unlimited sub-linear `bond_xp`, and non-combat utility signals (light radius, forage ping, *Silt-Turtle* gentle **Hearth-Spool** warmth tick).
* **`MaterialSinkTable` (Data Registry):** Links every existing `ItemResource` tag (`CLAY`, `FIBER`, `RIVETS`, `CHITIN`, `SPORES`, etc.) to both core recipes *and* Housing/Pet crafting recipes so future balance passes can tune surplus sinks in one table.
* **Prototype Milestone (Post-Core):** Ship **1 Core Terrace + 2 stations (*Kiln & Loom*, *Tack & Collar Table*) + 2 pets (*Lantern-Moth*, *Geode-Beetle*)** first to validate the Loop 3+ crafting feel before filling out the full 6-pet incubator & multi-wing blueprints.
