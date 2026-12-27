# PROJECT: SEED-WALKER — ACT II WORLD, CREATURES, DUNGEONS, INSTANCES & BOSS ART PROMPT PACK

**Document Type:** Complete Art Direction & Sprite/Concept Prompt Pack (*Act II — New Babel / Overworld* + *Act I World Bosses Completed*)  
**Pairs With:** `seed_walker_act_ii_player_npc_sprite_prompts_63cc7df5.md` *(Act II Hero, P.I.P. & Cast)*, `novel/act_ii_overworld_expansion_bible.md`, `seed_walker_act_i_frontier_creatures_bosses_sprite_prompts.md`  
**Art Direction Target:** **Hybrid 2.5D** — Crisp 3D MagicaVoxel world geometry + normal-mapped high-density pixel-art `Sprite3D` characters, creatures, and props  
**Lighting & Wardrobe Lock:** Humid late-afternoon sunset haze colliding with electric cyan/coral/amber neon reflections · Breathable streetwear layering (cropped flight jackets, rolled sleeves, vests, sneakers, waterproof aprons — no heavy winter robes)  
**Status:** Active Blueprint (6 Key Concept Renders Generated in Gallery!)

---

## MASTER STYLE SUFFIXES (CONSISTENT WITH ACT I & ACT II CAST)

Append these suffixes to keep every render cohesive inside Godot 4:
* **Environment / Town / Wilds Suffix:**  
  `3D MagicaVoxel isometric wide-panorama game environment render, crisp stepped voxel geometry, wet neon asphalt and medieval carved stone mashup, warm humid sunset haze colliding with electric cyan and amber reflections, high readability, subtle atmospheric drizzle, no text, no labels, no UI --ar 16:9`
* **Instance Interior Suffix:**  
  `3D MagicaVoxel cutaway interior diorama render, cozy self-contained Godot 4 PackedScene layout, rich warm filament vs. cool neon window contrast, crisp readable doorways and interactive props, lightly dressed voxel pixel-sprite NPCs, no text, no UI --ar 16:9`
* **Creature / Boss Sprite Suffix:**  
  `high-density voxel pixel art creature sprite, crisp readable silhouette for top-down three-quarter action RPG, normal-map friendly chunky facets, warm sunset and neon cyan rim light, front three-quarter view, neutral solid dark background, consistent scale and pixel density, no text, no labels --ar 1:1` *(use `--ar 16:9` for World Bosses)*
* **Vehicle / Prop Suffix:**  
  `3D MagicaVoxel game asset sheet render, chunky Final-Fantasy-meets-Minecraft stepped geometry, clean dark background, cohesive teal, brushed brass, and charcoal palette, no text, no UI --ar 16:9`

---

## 1. ACT I WORLD BOSSES *(GAP CLOSED — RENDERED IN GALLERY)*

Both missing **Act I World Boss** concept plates are now generated and live in the **Concept Art → World Bosses** tab:
* **WB-1 — *Old Lantern-Back* (Benign Giant):** Mountain-sized ancient *Silt-Turtle* carrying crumbling medieval aqueduct arches, cascading turquoise waterfalls, swaying brass lanterns, and fluttering *Lantern-Moths* under milky-gold cloud-ceiling godrays.
* **WB-2 — *The Monsoon Herd-King* (Loop 2+ Storm Alpha):** Towering alpha fusing translucent amethyst *Shard-Mantis* scythe arms with misty teal *Spore-Hulk* shoulders and glowing cyan rain-vent ridges amid diagonal tropical monsoon slashing through godrays.

---

## 2. MAIN TOWN — *NEW BABEL* (`0 m → +60 m`)

* **Grand Panorama *(Rendered in Gallery as `A2-M`)*:** Flooded river-gorge bay where glass towers wrap around floating medieval wizard keeps, wet neon crosswalks, *The Neon Flagon*, ramen stalls, curving *Sky-Tram*, and rooftop relay dishes aimed at a crescent moon.
* **Crosswalk Breach *(Act I → II Arrival)*:**
  > `Street-level Hybrid 2.5D voxel scene where a smoking circular borehole splits open across a rain-slicked New Babel crosswalk, twisted rebar and warm subterranean golden steam rising into cool electric-cyan neon dusk, glowing ramen food-truck awning and blurred traffic lights behind, tiny chunky Drill-Tank nose breaching the asphalt beside stunned lightly dressed pedestrians, [Environment Suffix]`
* **Sky-Tram Ring & Night Market:**
  > `Elevated three-quarter voxel view of a bustling night-market plaza beneath a curved Sky-Tram monorail trestle, steaming ramen and bao stalls strung with coral and amber paper lanterns, wet cobblestone meeting painted asphalt, glowing cyan vending kiosks, passing tram car silhouette, lively pedestrians in vests and rolled sleeves, [Environment Suffix]`
* **“Sparks” Customs Exterior *(Bridget Vance)*:**
  > `Corner street garage facade blending an arched brick workshop with brushed-steel shutters and glowing teal neon tubes, outdoor welding yard with sparking hydro-hover bike chassis on hydraulic lift, wrench icon sign above doorway, oil-stained checkered pavement reflecting amber sparks, [Environment Suffix]`

---

## 3. SIDE DISTRICTS / TOWNS (*THE 3 VERTICAL LAYERS*)

* **The Canopy-Roofs & Glass Conservatory *(Rendered in Gallery as `A2-S`)*:** Interconnected skyscraper rooftops strung with rope bridges, hanging emerald greenhouses, floating medieval stone arches, *Roof-Pigeons*, *Robo-Crows*, and Moon-aimed relay dishes.
* **The Under-Bridge Drydock *(`-10 m → +20 m` · `SUB-LEVEL A`)*:**
  > `Sweeping subterranean voxel vista beneath colossal concrete highway bridge piers spanning dark lapping harbor tide, suspended iron catwalks, warm amber halogen work-lamps over Kade's hover-boat drydock bay, sparking welding gantry, riveted steel bulkhead seam recessed into the rear pier subtly etched with three interlocking rings and cool cyan coolant leak, [Environment Suffix]`
* **The Drowned Turnpike *(`-40 m → 0 m` · Rift-Sea Trench)*:**
  > `Expansive misty ocean-trench voxel vista of half-submerged six-lane concrete highway overpasses receding into golden-teal dusk fog, buzzing cracked neon billboard frames jutting from bioluminescent cyan tide, crooked rusted steel harbor buoys pulsing soft amber lights across gentle chop, translucent Puddle-Koi drifting near flooded crosswalk paint, [Environment Suffix]`

### *Era-Shift* Lighting & Material Swap Guide (`Bridget's Workbench`)
| Era Toggle | Sky & Fog | Tower / Wall Material | Street Props Swap |
| :--- | :--- | :--- | :--- |
| **Past (*Fantasy*)** | Warm golden overcast haze | Candlelit carved masonry watchtowers | Ramen carts → bubbling brass cauldrons; neon signs → oil lanterns |
| **Present (*Default*)** | Humid sunset dusk + drizzle | Glass skyscrapers + floating stone keeps | Neon stalls, Sky-Tram, painted crosswalks, alloy ducts |
| **Future (*Sci-Fi*)** | Crisp pale indigo-silver air | Matte-white titanium panels + holo-frames | Crosswalks → light grids; booths → clean coolant-vent kiosks |

---

## 4. ALWAYS-INSTANCED HUBS (`CUTAWAY DIORAMAS`)

* **The Neon Flagon *(Loop 1 Cozy & Loop 4–5 Vail Booth Hook)*:**
  > `Cozy cutaway voxel interior of The Neon Flagon tavern blending dark carved timber booths with glowing cyan-and-amber neon beer-mug signs, espresso steamer bar, rain-streaked storefront glass facing wet crosswalks, corner Rhodes piano, recessed back corner booth subtly shadowed beneath dimmer warm light with two tiny brass spectacles glistening faintly on the tabletop, [Instance Interior Suffix]`
* **Drift-Pod Suites *(Capsule Inn)*:**
  > `Tight sleek cutaway voxel capsule hotel interior with stacked matte-white and warm-oak sleeping pods, soft cyan privacy curtains, tiny air-purifier vent glow, folding vanity mirror, luggage lockers beside a clean round porthole overlooking misty sunset skyscraper silhouettes, [Instance Interior Suffix]`
* **Rinn’s Corkboard Loft:**
  > `Cluttered atmospheric cutaway voxel rooftop apartment loft stuffed with towering bookshelf stacks, glowing cyan drafting monitors, one giant corkboard wall webbed in red yarn linking cave sketches, highway maps, and a tiny circle drawing of the Moon, warm desk lamp over rolled blueprints, rain tapping tall angled skylight windows, [Instance Interior Suffix]`
* **Lux & Scrap Emporium *(Vespera Lux)*:**
  > `Chic cutaway voxel luxury boutique and scrap-salvage gallery combining dark polished marble floors, holographic velvet display drapes, floating mannequin stands showcasing neon-trimmed streetwear armor, gleaming glass counter cases filled with golden charms and glowing gems, plum-and-gold spotlight beams, [Instance Interior Suffix]`
* **Under-Bridge Chop-Shop *(`SECTOR 01 — SUB-LEVEL A` Hatch)*:**
  > `Gritty warm-lit cutaway voxel mechanic bay nested inside a colossal bridge pier, hydraulic boat crane over a stripped hover-skiff hull, racks of oversized brass torque wrenches, blue-lit blueprint table, wet floor sump pump, rear titanium airlock wall showing the etched tri-circle seal glowing faint cyan, [Instance Interior Suffix]`

---

## 5. DUNGEON GATES (`G2-A`, `G2-B`, `G2-C`, `G2-D`) & SIGNATURE BOSSES

* **`G2-A` — *The Sunken Subway* (Gate & Boss *Line-04, The Commuter Chimera*):**
  * *Gate:*
    > `Wide voxel underground concourse sloping beneath cracked street pavement into dark flooded subway tracks, glowing broken tile arches, flickering warm overhead fluorescent strips, foreground brass-and-steel Turnstile Fare-Gate diegetic console glowing cyan with a slot for brass tokens, [Environment Suffix]`
  * *Boss (`Line-04`):*
    > `Menacing voxel boss fusing a rusted vintage steel subway car locomotive with jagged medieval carved-stone gargoyle armor plates, glowing amber headlight eyes, rattling pantograph horn crest, billowing cyan electrical arcs and steam beneath corroded wheel-claws, dramatic battle pose, [Creature Suffix]`
* **`G2-B` — *The Glass Conservatory* (Gate & Boss *Crowned Rook-Mother*):**
  * *Gate:* Already featured clearly in **`A2-S` (`act2_canopy_roofs_vista`)** with the foreground glowing brass hygrometer pedestal!
  * *Boss (`Crowned Rook-Mother`):*
    > `Towering majestic mechanical bird boss woven from scavenged billboard copper feathers, jagged black-metal wings, glowing cyan bioluminescent fungal roots trailing from talons, crowned in a halo of interlocking optical sensor rings humming with emerald-cyan 5G light, [Creature Suffix]`
* **`G2-C` — *The Flooded Turnpike Vault* (Gate & Boss *Buoy-Warden "Siren-02"*):**
  * *Gate:*
    > `Moody wide voxel harbor plaza descending into oily dark tidal swells framing a massive submerged concrete vault arch ringed by rust-streaked steel pilings, foreground glowing cyan submerged Toll-Booth Plinth console jutting just above rippled water beneath fog-wrapped broken highway spans, [Environment Suffix]`
  * *Boss (`Siren-02`):*
    > `Monumental barnacle-draped naval clock-tower colossus boss anchored by gleaming thick titanium tri-circle cables, glowing oxidized bronze sonar-bell chest pulsing turquoise waves, rusted steel ship-buoy shoulder pauldrons, looming through sea fog, [Creature Suffix]`
* **`G2-D` — *The Sky-Elevator Anchor* *(Reserved `Loop 3+ / 6+ / 10+` Expansion Slot)*:**
  > `Stark monumental vertical voxel glass elevator shaft rising seamlessly out of flooded New Babel stone straight into pale milky-gold dusk clouds, pristine pearl-white brushed-titanium framing etched with three interlocking rings, subtle distant white-and-gold shimmer behind frosted glass panels, [Environment Suffix]`

---

## 6. ACT II BESTIARY (12 SPECIES — *RENDERED IN GALLERY AS `A2-C`*) + 4 NAMED ELITES

The full 12-species scale lineup (*Roof-Pigeon*, *Puddle-Koi*, *Cable-Gecko*, *Lantern-Snail*, *Tram-Moth*, *Scrap-Crab* + *Robo-Crow*, *Fare-Hound*, *Asphalt Mimic*, *Fog-Drifter*, *Rivet-Golem*, *Static-Courier*) is rendered live in **`A2-C`**. *(Production note: strip the tiny auto-generated caption bar during sprite slicing.)*

### 4 Named Act II Elites / Mini-Boss Prompts
1. **Meter-Maid Null *(Crosswalks)*:**
   > `Polite eerie retro-futuristic parking-enforcer automaton mini-boss, crisp white-and-teal blocky visor chassis, neat peaked traffic cap, glowing amber ticket-stamp hand raised menacingly beside a tiny floating citation printer, clean dark background, [Creature Suffix]`
2. **Splicer-Boss “Rebar” *(Under-Bridge)*:**
   > `Bulky territorial chop-shop mech mini-boss assembled from bolted rusted concrete, yellow hazard girders, and stolen oversized brass torque wrenches strapped across its chest, glowing orange welding visor slit, heavy oil-stained piston arms, [Creature Suffix]`
3. **Old Iron-Fins *(Drowned Turnpike)*:**
   > `Oversized armored ancient Puddle-Koi mini-boss draped in oxidized harbor plates and barnacles, trailing glowing cyan fins and clutching a chipped brass pre-Compression ferry bell inside its blunt armored jaw, [Creature Suffix]`
4. **The Sky-Scribe *(Billboard Spire — Loop 2+)*:**
   > `Slender quiet floating observation drone mini-boss perched on thin mantis-like brass legs, pristine pearl-white lens head holding a razor-thin laser stylus projecting delicate glowing gold round spectacles outlines in mid-air, [Creature Suffix]`

---

## 7. ACT II WORLD BOSS — *LEVIATHAN-09* (*RENDERED IN GALLERY AS `A2-WB`*)

* **Phase 1 — Surface Run *(Rendered in Gallery as `A2-WB`)*:** Half glowing sea-serpent, half rusted battleship hull smashing through submerged highway pylons while the Hydro-Sub weaves floating neon mines.
* **Phase 2 — Deep Dive *(Bioluminescent Trench)*:**
  > `Deep underwater Hybrid 2.5D voxel boss vista plunging beside submerged glowing highway billboards and pulsing harbor buoys, towering dark silhouette of Leviathan-09 coiling around thick iron anchor chains lit by electric-cyan porthole ribs and faint amber torpedo sparks, small Hydro-Sub headlight cones slicing through dense bioluminescent bubbles, [Environment Suffix]`
* **Phase 3 — *Era-Shift* Hardware Reveal:**
  > `Dramatic sci-fi reveal render of Leviathan-09 mid-charge as a rippling translucent prism-gold Era-Shift wave peels away its mythic cyan sea-serpent scales—exposing gleaming matte titanium server ribbing, glowing turbine pistons, and a radiant golden-white Strato-Core locked inside its exposed chest housing, [Environment Suffix]`

---

## 8. KEY ACT II VEHICLES, DEVICES & PROPS

* **Hero Vehicle — *Hydro-Sub / Speedboat*:**
  > `Chunky voxel transformable speedboat-to-submarine craft, matte charcoal and electric-teal armor plating, glowing cyan hydro-thruster fins folding over sleek rear vents, rounded clear bubble canopy showing hero visor silhouette, twin warm amber bow headlights and brass salvage tow-winch, [Vehicle Suffix]`
* **Hero Vehicle — *Airship / Jet (Strato-Core Ascent)*:**
  > `Sleek compact Hybrid 2.5D voxel transformable sky-jet airship hybrid, brushed steel and deep-navy aerodynamic wings, glowing golden-cyan Strato-Core turbine ring nested in tail, folded vertical lift vanes, warm cockpit rim glow built for breaking into lunar orbit, [Vehicle Suffix]`
* **Signature Prop — *Mint-Coil* *(Act II Hearth-Spool Upgrade)*:**
  > `Detailed isometric voxel-pixel game prop sheet of a scuffed pocket brushed-steel herb-vapor case with retractable heat-coil wire reel and snap-in glowing emerald-cyan spice pods, vented lip releasing crisp golden steam, clean dark background --ar 1:1`
* **Key Relics — *Temporal Wrench-Blade*, *Flicker-Goggles* & *Mk. II Alloy Cube*:**
  > `Clean isometric voxel-pixel relic showcase displaying three signature Act II items on dark background: a heavy brass-and-steel wrench-sword glowing electric cyan along its notched clock-gear edge; sleek vintage aviator goggles with glowing cyan-gold dual lenses; and a brushed matte-steel Mk. II Alloy Cube carrying one distinct diagonal pickaxe bevel notch along its top corner, [Vehicle Suffix]`

---

## 9. `LOOP 1 → LOOP 10+` VISUAL VARIETY & REPLAY MATRIX

To keep **New Babel** fresh across **10+ playthroughs** without building 10 separate cities, every Seed layers **modular visual swaps** over the exact same harbor layout:

| Loop Band | Visual Plate in Gallery | Active World / Street Variation | Modular Swap Hooks (Low Art Cost, Huge Variety) |
| :--- | :--- | :--- | :--- |
| **`Loop 1`** *(Baseline)* | **`A2-M`** *(Present)* · **`A2-S`** *(Canopy)* · **`A2-C`** *(Bestiary)* | Warm sunset dusk + light drizzle; clean *Neon Flagon* & Sky-Tram; uncracked harbor billboards. | Swaps **District Accent Packs** (*Coral Lanterns*, *Cyan Holograms*, *Amber Industrial Pipes*). |
| **`Loop 2`** *(Rupture / Rain)* | **`A2-W`** *(Monsoon / Static)* | Diagonal warm monsoon turning highway grates into waterfalls; *Safira's* chalk tally gains hash-marks. | Enables *Wet Pavement* shader roughness + *Static-Courier* bike afterimages. |
| **`Loop 3`** *(Era-Shift / Doors)* | **`A2-P`** *(Past)* · **`A2-F`** *(Future)* | Toggle *Bridget's Workbench* to peel towers into medieval stone (`A2-P`) or titanium monoliths (`A2-F`). | Unlocks **`G2-D`** frosted elevator shaft silhouette behind central harbor fog. |
| **`Loop 4–5`** *(Measured City)* | **`A2-UB`** *(`SUB-LEVEL A`)* · **`A2-G2C`** *(`Siren-02`)* | Amber-cyan lightning strikes wizard spires; *Golden Spectacles* flicker in subway windows & *Neon Flagon* booth. | Spawns **White-Framed Chests**, *Sky-Scribe* billboard etchings, & glowing `SUB-LEVEL A` coolant leaks. |
| **`Loop 6`** *(Open Frame / Unbound)* | **`A2-F`** + **`V-B`** *(White Atrium)* | Subtle pearl-white **tri-circle arches** shimmer above *Canopy-Roofs* during *Era-Shift* pauses. | Activates *Corrected* wireframe overlays on returning *Line-04*, *Rook-Mother* & *Siren-02*. |
| **`Loop 7–8`** *(Memory Bleed)* | *(Mixed Billboard Glitch Pass)* | Random harbor billboards flash **1-frame silhouettes of *Geode-Hearth*** or **`…E4`** waveforms across rain mist. | Swaps random street props with **Act I relic leaks** (*wooden lamp posts, moss-wrapped turnstiles*). |
| **`Loop 9`** *(Pre-Awakening Hush)* | *(Dusk Desaturation Pass)* | Harbor water loses half its cyan saturation during twilight while a **thin crimson rim** edges high clouds. | Suspends drifting rain/dust particles motionless for `0.6 s` during thunderclaps. |
| **`Loop 10+`** *(The Countess)* | **`A2-L10`** *(Sky Fracture)* | After `countess_awakened = true`, **`G2-D`** pierces obsidian-crimson clouds framed by a **ghostly shattered brass clockface** behind the Moon. | Keeps warm amber tavern windows lit below—contrast between home & cosmic dread! |

### Quick Modular Variety Levers (Zero New Map Builds)
1. **3 Billboard Decks:** Commercial dusk ads (`L1–3`) → glitching *Sector 01* schematics (`L4–6`) → *Geode-Hearth* memory flashes & `…E4` waveforms (`L7–10+`).
2. **Sky-Tram Livery Swaps:** Standard commuter teal → gold *Sky-Gala* festival banners → stark white-and-gold *Unbound* pod → crimson-rimmed `L10+` ghost car.
3. **NPC Wardrobe Weather Variants:** Breathable dusk streetwear → rolled-sleeve clear rain-ponchos (`Monsoon`) → crisp *Vespera Lux* gala scarves (`Loop 3+`).
4. **Creature Silhouette Drift:** Normal *Robo-Crow* / *Fog-Drifter* (`L1`) → sparking storm variants (`L2+`) → gold-cyan wireframe *Corrected* elites (`L4+`) → crimson-frost accents near `G2-D` (`L10+`).
5. **Tiny Gallery Cleanup Note:** On **`A2-G2C`** (`act2_var_drowned_turnpike_g2c`), swap the baked vault stencil `"B2-C"` → **`"G2-C"`** during final texture pass (and strip tiny auto-labels on **`A2-C`** when slicing sprites).

