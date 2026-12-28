# PROJECT: SEED-WALKER — ACT I BESTIARY & DUNGEON ENTRANCES
**Document Type:** Expansion & Gameplay Reference (Godot 4 Hybrid 2.5D)  
**Focus:** Expansive Wilds Scale, Benign & Malevolent Creatures (Drops & Crafting), and the 3 Initial Procedural Dungeon Entrances

---

## 1. EXPANSIVE SCALE RULE (WILDS & LANDMARKS)

To make *Seed-Walker* feel like a vast, living subterranean world rather than a chain of tight corridors, **every exterior wilds route, town approach, and dungeon gate** should push the horizon wide:
* **Deep Parallax Vistas:** Broken aqueducts, cascading distant waterfalls, terraced canyon ridges, and mist-veiled crystal outcrops receding far behind the playable path.
* **Generous Staging Plazas:** Open stone causeways, wide trestle bridges, and broad gatehouse decks so the player immediately reads their small pixel-sprite silhouette against monumental voxel architecture.
* **Unseen-Sun Lighting Continuity:** Milky-gold drifting cloud strata overhead diffuse daylight and volumetric godrays across vast distances with **no visible Sun disc**.
* **Stacked Verticality & Multi-Level Dungeons:** Always frame a tempting ledge, hanging bridge, or lower chasm shaft in the player's view—carrying straight into `G-A` vertical mine-shafts, `G-B` flooded step-wells, and `G-C` stacked titanium catwalks.

---

## 2. ACT I WILDS BESTIARY (HYBRID 2.5D SPRITES)

All wild creatures are built as **normal-mapped multi-view `Sprite3D` pixel rigs** so silhouettes pop cleanly against wet 3D voxel basalt. **Color & posture coding** separates safe critters from threats at a glance:
* **Benign Creatures:** Rounded silhouettes, soft golden-amber/cyan/sage accents, calm ambient motion, non-hostile AI.
* **Malevolent Creatures:** Sharp/bulky silhouettes, obsidian/ember, bruised amethyst, toxic teal, rusted iron, or glitch-cyan accents with clear attack telegraphs.

### A. Benign Creatures (Ambient Life, Farming & Utility)

| Creature | Visual Cue & Habitat | Behavior | Crafting & Loot Drops |
| :--- | :--- | :--- | :--- |
| **Lantern-Moth** | Glowing golden-amber winged moth drifting through godray shafts | Harmless; lingers near lamps and warm steam vents | *Glow Dust*, *Silk Filament* (for light wraps, lantern upgrades & dyes) |
| **Geode-Beetle** | Plump purple amethyst / amber crystal-backed scarab | Docile; curls up or flees if struck; back cluster is gently mineable | *Crystal Honey* (for *Geode-Honey Bun*), *Geode Shards*, rare *Sun-Ore* flecks |
| **Spore-Hound (Cap-Crawler)** | Small bulbous cyan-capped mushroom critter puffing soft spores | Shy; bounces away leaving harmless glowing trail | *Glow Mushroom Caps* (for *Glow-Cap Stew*), *Spore Dye*, *Soft Cap-Fiber* |
| **Weir-Strider** | Slender long-legged pale crane wading along shallow river weirs | Skittish alarm bird; chirps and takes flight when predators approach | *Soft Plume* (arrow/light-vest craft), *Weir Roe* (cooking/bait) |
| **Silt-Turtle** | Broad moss-and-amethyst boulder tortoise near damp basins | Slow neutral cruiser; doubles as calm stepping stone or resting perch | *Moss Pelt*, *Purified Cave Water* (condenses on shell), *River Clay* |
| **Pipe-Wisp** | Tiny glowing cyan clockwork spirit orbiting leaking brass/titanium pipes | Curious helper; drifts toward cracked walls & hidden caches | *Static Spark* (optional trade/light rune), *Fine Brass Scrap* |

### B. Malevolent Creatures (Combat, Gear & Rare Drops)

| Creature | Visual Cue & Habitat | Combat / Behavior | Crafting & Gear Drops |
| :--- | :--- | :--- | :--- |
| **Basalt Stalker** | Low-slung obsidian hound traced with glowing ember cracks | Ambush lunger leaping from dark ledges and canyon corners | *Raw Cave-Meat* (for *Ember-Beet Skewers*), *Charred Hide*, *Heavy* prefix blades |
| **Shard-Mantis** | Razor-armed purple amethyst insect perched by crystal clusters | Fast double-slash after a brief crystal shimmer telegraph | *Crystal Fang*, *Glass Chitin*, *Magic (Blue)* daggers & light vests |
| **Spore-Hulk** | Towering bloated teal fungal brute venting drifting spore mist | Slow bruiser creating toxic ground pools; escalates in *Misplaced Monsoon* | *Volatile Spores*, *Thick Bark-Plate*, *Cursed/Volatile* gear during Loop 2+ rain |
| **Rail-Burrower** | Segmented rusted-iron armored grub erupting near mine-cart rails | Tunnels underground, bursts out showering gravel & ore sparks | *Rusted Rivets*, *Iron Ore*, *...of the Delver* suffix pickaxes & tool belts |
| **Ruin-Sentinel** | Mossy carved stone construct with halberd & flickering amber eye slit | Disciplined sweeping guard protecting sunken arches & shrine plazas | *Ancient Brass*, *Chrono-Shards*, *Sun-Kissed* gear & *Unidentified* relics |
| **Leak-Wraith** *(Rare / Loop 2+)* | Flickering glitch-cyan silhouette dripping coolant near cracked pipes | Phasing stalker pulsing static; appears more often in *Gale Squall* / *Static Tempest* | *Coolant Vials*, *Static-Touched Cursed* gear, rare *Unique (Gold)* relic shards |

### Replay & Era-Shift Creature Variations
* **Loop 2+ Weather Mutation:** During *Misplaced Monsoon*, *Spore-Hulks* swell with storm-charged spores, *Lantern-Moths* shelter under awnings, and *Leak-Wraiths* wander further from Sub-Level B pipes.
* **Era-Shift Reskins (Past / Present / Future):** Same base AI and rigs swap materials via shader/sprite sheet palettes (e.g., *Ruin-Sentinel* → *Mossy Golem* in Past, *Riot-Frame* in Present, *Orbital Drone-Warden* in Future).

---

## 3. THE 3 INITIAL DUNGEON ENTRANCES (STAGING THRESHOLDS)

Only the **exterior entrance threshold** is authored here—serving as a monumental landmark in the expansive wilds where the player **configures run options** before stepping into a fresh, on-the-spot Diablo 1–style procedural dungeon.

| Gate ID | Name & Linked Tileset | Landmark Silhouette & Staging Console | Initial Theme / Tier |
| :--- | :--- | :--- | :--- |
| **G-A** | **The Basalt Maw** *(Crystal-Vein Mine)* | Massive timber-braced cliff portal crossed by a sweeping iron trestle bridge over a misty gorge; foreground **brass winch & signal bell** console | Quarry / ore rails, *Rail-Burrowers*, *Amethyst/Amber* veins & cursed mining drops |
| **G-B** | **The Sunken Weir Arch** *(Fungal Catacombs)* | Vast flooded basin with distant broken viaduct arches; half-submerged mushroom-draped archway; foreground **carved stone rune-dial plinth** | Flooded wading chambers, *Spore-Hulks* & *Ruin-Sentinels*, spore/water affixes |
| **G-C** | **The Split-Bulkhead Descent** *(Lower Vault / Sub-Level B)* | Towering cracked cathedral arch peeling open to brushed-titanium doors marked with the **exact three interlocking rings (tri-circle)** emblem & gushing cyan coolant; foreground **brass-and-glass pressure terminal** | Stone-meets-sci-fi leaks, *Leak-Wraiths*, *Unidentified* high-tier relics & Era-Shift teasers |

### Interactive Entrance Options (Run Setup Panel)
Interacting with each gate's foreground console (winch bell, rune dial, or pressure terminal) opens a lightweight **Descent Setup** overlay before generating the dungeon instance:
1. **Difficulty Tier:** *Survey* (relaxed gather/explore, lower Magic odds) · *Delve* (standard Loop 1 balance) · *Abyssal* (harder elites, stronger Cursed/Unique odds) · *Apex* (Loop 2+ unlock, double affixes & boss surges).
2. **Depth Choice:** *Shallow (2 Floors)* · *Standard (3–4 Floors)* · *Deep Dive (5+ Floors w/ Vault Boss)*.
3. **Weather / Drift Modifier (Loop 2+):** *Calm Baseline*, *Humid Drift*, *Misplaced Monsoon* (boosts water/spore affixes), *Gale Squall*, or *Static Tempest* (**Loop 4+**, or `>125%` Beacon Resonance; high Cursed/Unique weight).
4. **Era-Shift State (when gear unlocked):** Toggle *Past (Fantasy)*, *Present (Reality-Fiction)*, or *Future (Sci-Fi)* before descent using Chrono-Charge.
5. **Fresh Seed Roll:** Generates a brand-new dungeon layout on the spot every entry—replayable endlessly within the same run.

---

## 4. EXPANDING ACROSS FUTURE PLAYTHROUGHS (RESERVED GATE SOCKETS)

The wilds map intentionally reserves **empty landmark sockets** that open as players complete more runs and Loops:
* **Loop 2+ Unlocked Gates:** Sealed rock fissures, dried geyser basins, and overgrown rail shafts crack open during temporal drift—hosting new themed procedural entrances across the outer wilds.
* **Loop 3+ Anomaly Gates:** Tri-circle mini-shrines and glitched **Time-Echo Ruin** doors (spawning echoes of a player's wiped prior-Seed bases) appear dynamically across unexplored canyon ledges.
* **Godot 4 Scene Design:** Every gate threshold is a reusable exterior `Node3D` landmark + `DungeonGateConfig` resource feeding the procedural dungeon generator scene, keeping new entrances fast to author without modifying core town or wilds chunks.
