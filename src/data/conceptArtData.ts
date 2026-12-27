export type ConceptCategory = 'map' | 'streets' | 'wilds' | 'frontier' | 'creatures' | 'gates' | 'instance' | 'dungeon' | 'bosses' | 'act2' | 'act3' | 'villain' | 'jackets' | 'ui';

export interface ConceptArtItem {
  id: string;
  code: string;
  category: ConceptCategory;
  categoryLabel: string;
  variation: string;
  title: string;
  location: string;
  weatherPhase: string;
  imagePath: string;
  alt: string;
  summary: string;
  wardrobeNote: string;
  reviewPrompt: string;
  sourceDocId: string;
  aspect?: 'video' | 'portrait' | 'square';
}

export const ACT1_CONCEPT_ART: ConceptArtItem[] = [
  {
    id: 'act1-map-geode-a',
    code: 'M-A',
    category: 'map',
    categoryLabel: 'Maps',
    variation: 'Variation A',
    title: 'Geode-Hearth · Humid Drift',
    location: 'Geode-Hearth (Main Hub)',
    weatherPhase: 'Loop 1 baseline → early Loop 2 mist',
    imagePath: '/src/assets/images/concept_act1_map_geode_mist_1798373960110.jpg',
    alt: 'Elevated isometric diorama of Geode-Hearth inside an amethyst geode with warm hanging Sun-Crystal lamps, steaming water channels, and villagers in lightweight clothes',
    summary:
      'Elevated 3/4 hub diorama showing vertical stone terraces, wooden bridges over warm steaming runoff, and dense hanging Sun-Crystal lighting refracting through muggy cavern haze—no palm trees or beaches.',
    wardrobeNote:
      'Townsfolk wear sleeveless linen tunics, cropped trousers, light vests, woven sun hats, and sandals.',
    reviewPrompt:
      'Do you like this dense terraced geode silhouette and warm misty baseline for Loop 1 town exploration?',
    sourceDocId: 'act1-script',
  },
  {
    id: 'act1-map-spore-b',
    code: 'M-B',
    category: 'map',
    categoryLabel: 'Maps',
    variation: 'Variation B',
    title: 'Spore-Mire & Glass-Weir · Monsoon',
    location: 'Act I Side-Towns',
    weatherPhase: 'Loop 2+ Misplaced Monsoon',
    imagePath: '/src/assets/images/concept_act1_map_spore_monsoon_1798373961080.jpg',
    alt: 'Overhead three-quarter view of volcanic mushroom terraces and plank bridges battered by warm diagonal rain streaks and rising cavern steam',
    summary:
      'Dark volcanic rock terraces, cyan mushroom caps, and wooden weir bridges soaked by time-misplaced warm torrential rain. Puddle ripples and rising steam drive the "tropical weather, subterranean rock" contrast.',
    wardrobeNote:
      'Crossing adventurers wear short-sleeve vests, tank tunics, rolled shorts, light headscarves, and thin open wraps.',
    reviewPrompt:
      'Does the diagonal rain density feel dramatic enough for Loop 2+ while keeping silhouettes readable?',
    sourceDocId: 'act1-lineage',
  },
  {
    id: 'act1-map-ceiling-c',
    code: 'M-C',
    category: 'map',
    categoryLabel: 'Maps',
    variation: 'Variation C',
    title: 'Geode-Hearth · Diffused Cloud-Ceiling',
    location: 'Geode-Hearth (Main Hub)',
    weatherPhase: 'Unseen-Sun ceiling · Loop 1 signature lighting',
    imagePath: '/src/assets/images/concept_act1_map_diffused_ceiling_1798375440421.jpg',
    alt: 'Wide voxel view of Geode-Hearth beneath a glowing overcast cloud ceiling that hides the sun completely while pouring warm diffused daylight and sweeping volumetric godrays over wet stone bridges and townsfolk in light clothing',
    summary:
      'Locks in the Underworld’s "Unseen-Sun" magic: dense milky-gold drifting cloud layers completely obscure the cavern ceiling (no Sun disc or blue sky), diffusing warm daylight into sweeping volumetric godrays across bridges, waterfalls, and amethyst ledges.',
    wardrobeNote:
      'Townsfolk wear breezy sleeveless tunics, rolled-sleeve shirts, light vests, cropped trousers, woven sun hats, and sandals.',
    reviewPrompt:
      'Strongest signature look for the Underworld—does this milky cloud ceiling + godray mood feel right as the Act I baseline?',
    sourceDocId: 'master-spec',
  },
  {
    id: 'act1-map-geode-sprawl-d',
    code: 'M-D',
    category: 'map',
    categoryLabel: 'Maps',
    variation: 'Grand Fusion A',
    title: 'Geode-Hearth · Bustling Weir City',
    location: 'Geode-Hearth (Expanded Opening Hub)',
    weatherPhase: 'Unseen-Sun ceiling · warm humid Loop 1',
    imagePath: '/src/assets/images/concept_act1_map_geode_sprawl_1798375688840.jpg',
    alt: 'Ultra-wide view of an expanded bustling Geode-Hearth featuring stacked cottages, colorful market stalls, triple wooden river weirs, glowing cyan mushroom terraces, hanging amber lanterns, wading villagers in light clothes, and a glowing diffused cloud ceiling pouring volumetric godrays',
    summary:
      'Direct fusion of all three favorites at expanded hub scale: Spore-Mire’s crisp wet volcanic voxel rock, cyan fungi, and river weirs + Humid Drift’s busy warm market awnings, cottages, wading villagers, and amber lanterns + the Diffused Cloud-Ceiling pouring warm godrays across multiple bridge tiers.',
    wardrobeNote:
      'Villagers browse stalls and wade along the warm basin in sleeveless tunics, rolled linen pants, light vests, sun hats, and sandals.',
    reviewPrompt:
      'Best candidate for locking Geode-Hearth’s opening arrival frame—captures huge scale while staying lively, warm, and inviting.',
    sourceDocId: 'master-spec',
  },
  {
    id: 'act1-map-geode-grand-e',
    code: 'M-E',
    category: 'map',
    categoryLabel: 'Maps',
    variation: 'Grand Fusion B',
    title: 'Geode-Hearth · Deep Canyon Horizon',
    location: 'Geode-Hearth (Expanded Opening Hub)',
    weatherPhase: 'Unseen-Sun ceiling · Loop 1 calm haze',
    imagePath: '/src/assets/images/concept_act1_map_geode_grand_a_1798375674646.jpg',
    alt: 'Grand deep-perspective voxel view of Geode-Hearth receding through massive rock arches and an arched distant bridge over a river weir flanked by glowing cyan mushrooms and warm amber cottages beneath a diffused golden cloud ceiling',
    summary:
      'Pulls the horizon deep past a massive aqueduct arch and wooden river weir so the starting city feels genuinely vast, pairing sharp 3D voxel cliffs and cyan mushrooms with warm lantern cottages and golden godrays.',
    wardrobeNote:
      'Foreground and bridge sprites wear light sleeveless shirts, cropped trousers, vests, and woven sun hats.',
    reviewPrompt:
      'Gives the strongest sense of vertical depth and distant districts to explore—use this layout for the playable 3D vista?',
    sourceDocId: 'master-spec',
  },
  {
    id: 'act1-map-geode-grand-f',
    code: 'M-F',
    category: 'map',
    categoryLabel: 'Maps',
    variation: 'Grand Fusion C',
    title: 'Geode-Hearth · Godray Monsoon (Loop 2+)',
    location: 'Geode-Hearth (Loop 2+ Weather Shift)',
    weatherPhase: 'Loop 2+ Misplaced Monsoon + godrays',
    imagePath: '/src/assets/images/concept_act1_map_geode_grand_b_1798375674422.jpg',
    alt: 'Expanded Geode-Hearth under a glowing diffused cloud ceiling with diagonal warm monsoon rain slashing straight through golden godrays across wet stone bridges, steaming waterfalls, cyan mushrooms, and warm lantern-lit cottages',
    summary:
      'Shows the Loop 2+ weather transition directly over the expanded Geode-Hearth layout: warm monsoon rain cuts diagonally right through the diffused cloud-ceiling godrays while amber cottage windows stay cozy and readable.',
    wardrobeNote:
      'Same breathable warm-weather outfits across the entire town so nothing turns into heavy winter rain gear.',
    reviewPrompt:
      'Shows how Loop 2+ rain transforms the exact same town scene without losing warmth or readability.',
    sourceDocId: 'loops-inventory',
  },
  {
    id: 'act1-town-grand-bridge',
    code: 'T-A',
    category: 'streets',
    categoryLabel: 'Streets & Fronts',
    variation: 'Entry Bridge',
    title: 'Grand Entry Bridge & Gatehouse',
    location: 'Geode-Hearth Main Approach',
    weatherPhase: 'Unseen-Sun ceiling · clear sightline',
    imagePath: '/src/assets/images/concept_act1_town_grand_bridge_1798378621166.jpg',
    alt: 'Third-person hero view crossing a grand arched stone voxel bridge toward Geode-Hearth gatehouse flanked by glowing purple crystals, cyan mushrooms, amber lanterns, roaring waterfalls, and lightly dressed villagers beneath a glowing diffused cloud ceiling',
    summary:
      'Hero 3rd-person approach inspired by AQ3D Battleon and dwarven city gates. Clear walkable sightline through the main stone arch flanked by amethyst crystal clusters, cyan mushroom planters, amber lanterns, and thundering river waterfalls.',
    wardrobeNote:
      'Bridge pedestrians wear sleeveless linen tunics, cropped trousers, vests, sun hats, and sandals.',
    reviewPrompt:
      'Godot 4 benchmark for the opening playable camera angle as the player enters town.',
    sourceDocId: 'godot4-tech-plan',
  },
  {
    id: 'act1-town-market-alley',
    code: 'T-B',
    category: 'streets',
    categoryLabel: 'Streets & Fronts',
    variation: 'Side Street',
    title: 'Market Alley & Icon Storefronts',
    location: 'Geode-Hearth Commerce Lane',
    weatherPhase: 'Humid steam grates · diffused godrays',
    imagePath: '/src/assets/images/concept_act1_town_market_alley_1798378623365.jpg',
    alt: 'Street-level view down a sloped voxel cobblestone alley lined with colorful cloth awnings, wooden swinging icon signs for anvil, stew bowl, lantern, and potion bottle, steaming grates, cyan mushrooms, amber crystals, and lightly dressed shoppers',
    summary:
      'Tight side-street modularity kit for Godot 4: stepped cobblestone lanes, woven cloth awnings, barrels, steam grates, mixed cyan mushroom and amber crystal accents, and pure icon-based swinging shop signs (anvil, stew bowl, lantern, potion).',
    wardrobeNote:
      'Shoppers and vendors wear breezy sleeveless tunics, vests, rolled linen pants, headscarves, and sun hats.',
    reviewPrompt:
      'Strong modular kit showing how narrow side streets keep the town feeling dense and lived-in.',
    sourceDocId: 'godot4-tech-plan',
  },
  {
    id: 'act1-town-forge-foundry',
    code: 'T-C',
    category: 'streets',
    categoryLabel: 'Streets & Fronts',
    variation: 'Business Front',
    title: 'Bram’s Forge & Vehicle Bay Hatch',
    location: 'Craftsman Quarter (Geode-Hearth)',
    weatherPhase: 'Warm molten hearth · cyan pipe leak',
    imagePath: '/src/assets/images/concept_act1_town_forge_foundry_1798378624246.jpg',
    alt: 'Exterior street view of Bram Forge carved from dark basalt with glowing amber veins, recessed forge hearth, outdoor voxel anvil, steaming cooling trough, iron mine-cart rails entering a heavy double-door vehicle bay, and a glowing cyan pipe running down the gutter',
    summary:
      'Ironforge-inspired cozy voxel frontage uniting two core landmarks: Bram’s open-air anvil work yard beside the molten basalt arch, and iron rails descending straight into The Trestle Pit vehicle bay doors—with a glowing cyan Sub-Level B coolant pipe tucked along the wet gutter.',
    wardrobeNote:
      'Smith and apprentice wear rolled-sleeve work shirts, leather aprons over sleeveless vests, cropped trousers, and boots.',
    reviewPrompt:
      'Locks down the exact doorway layout between the Craftsman forge yard and the instanced vehicle bay.',
    sourceDocId: 'act1-hubs',
  },
  {
    id: 'act1-town-flagon-inn-row',
    code: 'T-D',
    category: 'streets',
    categoryLabel: 'Streets & Fronts',
    variation: 'Hub Frontages',
    title: 'The Amber Flagon & Hollow Geode Inn',
    location: 'Hospitality Corner (Geode-Hearth)',
    weatherPhase: 'Wet cobblestone sheen · godrays',
    imagePath: '/src/assets/images/concept_act1_town_flagon_inn_row_1798378624486.jpg',
    alt: 'Street-corner view of two instanced hub facades side by side: The Amber Flagon tavern with oak double doors, barrel terrace, and mug icon sign on the left, and The Hollow Geode Inn carved into towering purple amethyst rock with stepped entry and crescent icon sign on the right',
    summary:
      'Side-by-side exterior framing for the two signature instanced hub entrances: The Amber Flagon (warm timber, oak double doors, barrel terrace, mug sign) and The Hollow Geode Inn (stepped entry carved straight into purple amethyst crystal rock, crescent lantern sign).',
    wardrobeNote:
      'Patrons chat on the damp plaza in sleeveless shirts, open vests, cropped linen pants, and sandals.',
    reviewPrompt:
      'Clean doorway readability so players immediately spot which facades open into dedicated interior instances.',
    sourceDocId: 'act1-hubs',
  },
  {
    id: 'act1-town-civic-plaza',
    code: 'T-E',
    category: 'streets',
    categoryLabel: 'Streets & Fronts',
    variation: 'Upper Plaza',
    title: 'Civic Plaza & Tri-Circle Doorway',
    location: 'Upper Terrace Overlook',
    weatherPhase: 'Diffused cloud-ceiling reflection',
    imagePath: '/src/assets/images/civic_plaza_tri_circle_1798414543377.jpg',
    alt: 'Reverse elevated view from Geode-Hearth upper plaza overlooking the city bridges and canyon arch, featuring a circular reflecting basin, Orin curved stone archway, and a sealed circular stone doorway carved with three interlocking rings beneath diffused golden godrays',
    summary:
      'Reverse panoramic landmark shot from the upper terrace: tiered reflecting basin mirroring the milky-gold cloud ceiling, Orin’s arched appraisal alcove, and the exact three-interlocking-rings tri-circle doorway seeded for Loop 3+.',
    wardrobeNote:
      'Strolling citizens wear lightweight tunics, vests, cropped trousers, woven sun hats, and sandals.',
    reviewPrompt:
      'Confirms how the upper plaza ties back toward the lower bridges and nails the true tri-circle emblem.',
    sourceDocId: 'master-spec',
  },
  {
    id: 'act1-town-env-swaps',
    code: 'T-F',
    category: 'streets',
    categoryLabel: 'Streets & Fronts',
    variation: 'Environmental Swap',
    title: 'Lower Canal · Alternate Crystal Biome',
    location: 'Geode-Hearth (Replay Accent Demo)',
    weatherPhase: 'Unseen-Sun ceiling · golden mineral set',
    imagePath: '/src/assets/images/concept_act1_town_environmental_swaps_1798378626588.jpg',
    alt: 'Wide canal view of the exact same Geode-Hearth stone bridge and market layout swapped from cyan mushrooms to towering golden-amber mineral spires, seafoam-green crystal formations, wooden boat landings, and copper mist grates beneath diffused golden godrays',
    summary:
      'Demonstrates seed-based environmental variety on the exact same city skeleton: swaps cyan mushrooms for golden-amber mineral spires, seafoam crystal formations, copper steam grates, and wooden canal boat landings—zero layout rebuild needed in Godot 4.',
    wardrobeNote:
      'Dockhands and villagers stay in sleeveless linen tunics, rolled-sleeve shirts, cropped shorts, and sun hats.',
    reviewPrompt:
      'Proves how Seed-to-Seed accent packs (mushrooms vs. crystals vs. mineral spires) keep replays fresh.',
    sourceDocId: 'godot4-tech-plan',
  },
  {
    id: 'act1-wilds-spore-trail',
    code: 'W-A',
    category: 'wilds',
    categoryLabel: 'Wilds',
    variation: 'Spore Trail',
    title: 'Luminous Spore-Trail & Weir Crossing',
    location: 'Act I Outer Wilds (Outside Geode-Hearth)',
    weatherPhase: 'Unseen-Sun ceiling · Loop 1 warm mist',
    imagePath: '/src/assets/images/concept_act1_wilds_spore_trail_clean_1798378932885.jpg',
    alt: 'Third-person view of a wet volcanic voxel trail outside Geode-Hearth with stepping stones, a low wooden footbridge over a glowing creek, giant cyan mushrooms, amethyst outcrops, lantern icon signpost, diffused milky-gold cloud ceiling pouring godrays, and hero with fairy-lantern P.I.P.',
    summary:
      'Signature wilds route leaving Geode-Hearth: wet volcanic stepping stones curving beside a shallow steaming stream, a low plank footbridge, mixed cyan mushrooms and amethyst outcrops, and a pure lantern-icon trail signpost leading deeper into the fog.',
    wardrobeNote:
      'Hero wears a sleeveless linen tunic, light utility vest, cropped trousers, wrist wraps, and light boots—zero cloak or heavy armor.',
    reviewPrompt:
      'Sets the traversal mood between the main town and randomized side settlements.',
    sourceDocId: 'act1-lineage',
  },
  {
    id: 'act1-wilds-rail-overlook',
    code: 'W-B',
    category: 'wilds',
    categoryLabel: 'Wilds',
    variation: 'Mineral Gorge',
    title: 'Sunken Terraces & Ancient Rail Overlook',
    location: 'Act I Outer Wilds (Alternate Biome Accent)',
    weatherPhase: 'Unseen-Sun ceiling · steam vent haze',
    imagePath: '/src/assets/images/concept_act1_wilds_rail_overlook_1798378914923.jpg',
    alt: 'Elevated voxel overlook spanning a misty gorge with an abandoned iron mine-cart trestle bridge, golden-amber mineral spires, seafoam crystals, puffing steam vents, distant glowing tent camp, diffused golden cloud ceiling, and hero with fairy-lantern P.I.P.',
    summary:
      'Shows wilds biome variety without mushrooms: terraced volcanic ridges glowing with golden-amber mineral spires and seafoam crystal veins, an abandoned mine-cart trestle spanning a steaming chasm, and a tiny frontier camp perched on the far ledge.',
    wardrobeNote:
      'Hero stands on the warm overlook in a short-sleeve shirt, light vest, rolled cargo trousers, and boots.',
    reviewPrompt:
      'Proves how Accent Packs (crystal spires + steam vents + trestle rails) make side wilds routes feel distinct per run.',
    sourceDocId: 'godot4-tech-plan',
  },
  {
    id: 'act1-wilds-frontier-monsoon',
    code: 'W-C',
    category: 'wilds',
    categoryLabel: 'Wilds',
    variation: 'Frontier Village',
    title: 'Frontier Settlement · Monsoon (Loop 2+)',
    location: 'Act I Randomized Side Settlement',
    weatherPhase: 'Loop 2+ Misplaced Monsoon + godrays',
    imagePath: '/src/assets/images/concept_act1_wilds_frontier_monsoon_1798378914762.jpg',
    alt: 'Terraced subterranean frontier settlement under a glowing diffused cloud ceiling with warm diagonal monsoon rain slashing through golden godrays across mismatched wooden huts, woven awnings, boardwalk puddles, cyan mushrooms, purple crystal rocks, and villagers in light clothes',
    summary:
      'Reference for a smaller side settlement generated with a fresh street layout per time period and loop—mismatched boardwalks, canvas awnings, mixed cyan mushrooms and amethyst rock, all swept by warm Loop 2+ monsoon rain cutting straight through golden godrays.',
    wardrobeNote:
      'Villagers gather beneath awnings in sleeveless tunics, light vests, cropped pants, woven sun hats, and sandals—no heavy raincoats.',
    reviewPrompt:
      'Captures the fresh randomized village layout + warm tropical monsoon contrast across stone terraces.',
    sourceDocId: 'act1-lineage',
  },
  {
    id: 'act1-creatures-benign',
    code: 'C-A',
    category: 'creatures',
    categoryLabel: 'Creatures',
    variation: 'Benign Fauna',
    title: 'Act I Wilds · Benign Creatures Lineup',
    location: 'Outer Wilds Meadow & Weir',
    weatherPhase: 'Unseen-Sun ceiling · Loop 1 calm mist',
    imagePath: '/src/assets/images/concept_act1_wilds_benign_creatures_1798379708544.jpg',
    alt: 'Hybrid 2.5D creature sheet showing six benign pixel-sprite creatures in an expansive 3D voxel canyon meadow with golden godrays: glowing Lantern-Moth, amethyst Geode-Beetle, cute cyan Spore-Hound, pale Weir-Strider crane, mossy amethyst Silt-Turtle, and cyan Pipe-Wisp beside lightly dressed hero',
    summary:
      'Six safe ambient & harvestable species designed for readable Hybrid 2.5D silhouettes: Lantern-Moth (Glow Dust / Silk), Geode-Beetle (Crystal Honey / Shards), Spore-Hound (Glow Mushrooms), Weir-Strider (Plumes / warning chirp), Silt-Turtle (Moss Pelt / Cave Water), and Pipe-Wisp (guides to leaks).',
    wardrobeNote:
      'Scale-reference hero wears sleeveless linen tunic, short utility vest, cropped trousers, light boots, and P.I.P. fairy-lantern.',
    reviewPrompt:
      'Strong cozy color coding against dark wet voxel stone—each creature clearly reads as harmless before players even approach.',
    sourceDocId: 'act1-bestiary-gates',
  },
  {
    id: 'act1-creatures-malevolent',
    code: 'C-B',
    category: 'creatures',
    categoryLabel: 'Creatures',
    variation: 'Malevolent Foes',
    title: 'Act I Wilds · Malevolent Creatures Lineup',
    location: 'Volcanic Outcrops & Rail Ridges',
    weatherPhase: 'Unseen-Sun godrays · moody basalt contrast',
    imagePath: '/src/assets/images/concept_act1_wilds_malevolent_creatures_1798379709944.jpg',
    alt: 'Hybrid 2.5D monster sheet showing six malevolent pixel-sprite creatures across stepped 3D voxel ledges facing the lightly dressed hero: obsidian Basalt Stalker hound, amethyst Shard-Mantis, bloated teal Spore-Hulk, rusted Rail-Burrower grub, mossy stone Ruin-Sentinel with halberd, and flickering glitch-cyan Leak-Wraith',
    summary:
      'Six hostile threats built to feed crafting and Diablo 1–style loot tables: Basalt Stalker (Raw Cave-Meat / Heavy blades), Shard-Mantis (Crystal Fang / Magic gear), Spore-Hulk (Volatile Spores / Monsoon Cursed rolls), Rail-Burrower (Iron Ore / Delver suffix), Ruin-Sentinel (Ancient Brass / Unidentified relics), and rare Leak-Wraith (Coolant Vials / Unique shards).',
    wardrobeNote:
      'Lightly dressed hero faces the ledge line with clean silhouette contrast against dark volcanic basalt and glowing threats.',
    reviewPrompt:
      'Sharp silhouette and palette split—obsidian/ember, amethyst, toxic teal, iron rust, mossy stone, and glitch cyan never blur together.',
    sourceDocId: 'act1-bestiary-gates',
  },
  {
    id: 'act1-gate-basalt-maw',
    code: 'G-A',
    category: 'gates',
    categoryLabel: 'Dungeon Gates',
    variation: 'Entrance 01 · Mine',
    title: 'The Basalt Maw (Crystal-Vein Mine Gate)',
    location: 'Act I Outer Wilds · Quarry Gorge',
    weatherPhase: 'Unseen-Sun ceiling · vast cliff vista',
    imagePath: '/src/assets/images/concept_act1_gate_basalt_maw_1798379711605.jpg',
    alt: 'Ultra-expansive voxel canyon vista showing a monumental timber-braced Basalt Maw mine portal across an arched iron mine-cart trestle bridge over a misty waterfall chasm, golden-amber mineral spires, cyan mushrooms, and a foreground staging deck with a brass winch and signal bell beside the tiny hero',
    summary:
      'First of 3 initial dungeon thresholds: colossal carved quarry gate spanning a deep misty chasm on a curved iron trestle bridge. Players ring/crank the foreground brass winch & signal bell console to select difficulty, depth, weather drift, and Era-Shift state before rolling a fresh procedural mine run.',
    wardrobeNote:
      'Tiny scale-reference hero in sleeveless tunic, vest, and cropped trousers emphasizes monumental canyon expanse.',
    reviewPrompt:
      'Sets the huge wide-horizon scale target for wilds dungeon entrances—plus an unmistakable diegetic run-setup console.',
    sourceDocId: 'act1-bestiary-gates',
  },
  {
    id: 'act1-gate-sunken-weir',
    code: 'G-B',
    category: 'gates',
    categoryLabel: 'Dungeon Gates',
    variation: 'Entrance 02 · Catacombs',
    title: 'The Sunken Weir Arch (Catacombs Gate)',
    location: 'Act I Outer Wilds · Flooded Basin',
    weatherPhase: 'Unseen-Sun ceiling · golden water godrays',
    imagePath: '/src/assets/images/concept_act1_gate_sunken_weir_1798379711446.jpg',
    alt: 'Expansive flooded subterranean cavern basin with distant broken viaduct arches, towering waterfalls, a massive half-submerged stone vaulted dungeon archway overgrown with glowing cyan mushrooms and amber lanterns, and a foreground stone causeway featuring a circular carved rune-dial plinth beside the tiny hero',
    summary:
      'Second initial dungeon threshold: a sweeping misty basin backed by broken viaduct arches leading to a mushroom-draped vaulted arch descending under dark teal water. The carved circular stone rune-dial plinth on the foreground landing handles difficulty, depth, and modifier selection before wading in.',
    wardrobeNote:
      'Lightly dressed hero stands beside the sunlit rune-dial plinth with P.I.P. fairy-lantern glowing softly.',
    reviewPrompt:
      'Captures ancient flooded mystery and wide-open basin scale for the Fungal Catacombs entry point.',
    sourceDocId: 'act1-bestiary-gates',
  },
  {
    id: 'act1-gate-split-bulkhead',
    code: 'G-C',
    category: 'gates',
    categoryLabel: 'Dungeon Gates',
    variation: 'Entrance 03 · Vault',
    title: 'The Split-Bulkhead Descent (Sub-Level B Gate)',
    location: 'Act I Outer Wilds · Deep Rift Chasm',
    weatherPhase: 'Unseen-Sun godrays · leaking coolant mist',
    imagePath: '/src/assets/images/concept_act1_gate_split_bulkhead_1798379712614.jpg',
    alt: 'Monumental wide-horizon voxel canyon chasm where an enormous cracked medieval cathedral stone vault peels open to reveal brushed-titanium sci-fi bulkhead doors carved with three interlocking rings, gushing glowing cyan coolant pipes, a wide foreground stone staging deck with a glowing brass-and-glass pressure terminal, and tiny lightly dressed hero',
    summary:
      'Third initial dungeon threshold and Act I sci-fi reveal landmark: cracked cathedral masonry splits open over brushed-titanium blast doors stamped with the exact three-interlocking-rings emblem and pouring cyan coolant. Players tune difficulty and drift modifiers at the glowing foreground pressure terminal.',
    wardrobeNote:
      'Tiny hero in breathable light tunic and cropped trousers stands on the wide open stone deck emphasizing towering monument scale.',
    reviewPrompt:
      'Unmistakable anchor for the deepest initial Act I dungeon—and leaves space on outer cliffs for Loop 2+ gates.',
    sourceDocId: 'act1-bestiary-gates',
  },
  {
    id: 'act1-inst-flagon-a',
    code: 'I-A',
    category: 'instance',
    categoryLabel: 'Instances',
    variation: 'Variation A',
    title: 'The Amber Flagon · Warm Hearth',
    location: 'Instanced Tavern Interior',
    weatherPhase: 'Loop 1 baseline interior',
    imagePath: '/src/assets/images/concept_act1_inst_amber_flagon_a_1798373962567.jpg',
    alt: 'Cutaway 3D voxel interior of The Amber Flagon tavern with glowing amber wall crystals, a steaming stew cauldron, and pixel-sprite patrons in light shirts and vests',
    summary:
      'Cozy cutaway diorama designed as a self-contained Godot 4 PackedScene: warm basalt walls studded with amber geodes, damp cobblestone entry floor, central stew cauldron, and dice tables.',
    wardrobeNote:
      'Barkeeper and patrons wear rolled-sleeve shirts, light vests, shorts/cropped pants, aprons, and sandals.',
    reviewPrompt:
      'Strong cozy anchor for the Loop 1 tavern visit—should the doorway threshold keep cool cavern fog?',
    sourceDocId: 'act1-hubs',
  },
  {
    id: 'act1-inst-flagon-b',
    code: 'I-B',
    category: 'instance',
    categoryLabel: 'Instances',
    variation: 'Variation B',
    title: 'The Amber Flagon · Storm Vents',
    location: 'Instanced Tavern Interior',
    weatherPhase: 'Loop 2+ storm-shifted instance',
    imagePath: '/src/assets/images/concept_act1_inst_amber_flagon_b_1798373963479.jpg',
    alt: 'Moody cutaway interior of The Amber Flagon where warm storm rain lashes through high rock vents, ceiling fans circulate steam, and a glowing cyan pipe leaks under the bar',
    summary:
      'Higher-drama interior variant showing how instancing lets weather bleed inside: high slotted vents blow warm rain across slick wood planks while brass ceiling fans push steam—plus a leaking cyan pipe under the bar hinting at Sub-Level B.',
    wardrobeNote:
      'Open short-sleeve shirts, tank tops, and rolled linen pants keep the muggy indoor warmth unmistakable.',
    reviewPrompt:
      'Love the subtle cyan pipe leak under the bar—should Loop 2+ flip the tavern straight into this storm variant?',
    sourceDocId: 'act1-hubs',
  },
  {
    id: 'act1-dung-vault-a',
    code: 'D-A',
    category: 'dungeon',
    categoryLabel: 'Dungeons',
    variation: 'Variation A',
    title: 'Flooded Sun-Stone Crypt',
    location: 'Act I Procedural Dungeon',
    weatherPhase: 'Loop 1 humid crypt / Loop 2+ mist',
    imagePath: '/src/assets/images/concept_act1_dung_flooded_vault_a_1798373964781.jpg',
    alt: 'Angled Diablo 1 style isometric 3D voxel dungeon crypt flooded with ankle-deep steaming water, warm golden ceiling light shaft, glowing chest and sword drop, and hero in light vest with fairy-lantern P.I.P.',
    summary:
      'Classic Diablo 1 angled chamber in Hybrid 2.5D: ankle-deep warm steaming water flooding carved voxel tiles, strong golden ceiling shaft framing a loot chest and dropped blade, and crisp rim-lit hero + fairy-lantern P.I.P.',
    wardrobeNote:
      'Hero wears a fitted sleeveless tunic, short utility vest, rolled light cargo trousers, wrist wraps, and boots—no cloak.',
    reviewPrompt:
      'Great loot readability on the dry plinth—is this camera pitch right for Diablo-style dungeon clearing?',
    sourceDocId: 'gear-food',
  },
  {
    id: 'act1-dung-conduit-b',
    code: 'D-B',
    category: 'dungeon',
    categoryLabel: 'Dungeons',
    variation: 'Variation B',
    title: 'Displaced Tempest Conduit',
    location: 'Act I Procedural Dungeon',
    weatherPhase: 'Loop 2+ Gale Squall & Leak',
    imagePath: '/src/assets/images/concept_act1_dung_rusted_conduit_b_1798373964684.jpg',
    alt: 'Isometric procedural dungeon corridor mixing medieval stone arches with leaking cyan titanium pipes, warm storm rain pouring through a cracked ceiling, glowing golden dagger reflection, and lightly dressed hero',
    summary:
      'Where fantasy stonework visibly collides with leaking Sector 01 titanium conduits. Horizontal displaced rain pours through a jagged ceiling chasm, reflecting an unidentified golden relic dagger inside dark puddles.',
    wardrobeNote:
      'Breathable short-sleeve tunic, light harness belt, cropped linen pants, and sandals/light boots.',
    reviewPrompt:
      'Strongest showcase of Act I sci-fi leakage + Loop 2+ storm weather—use this contrast for deeper dungeon floors?',
    sourceDocId: 'gear-food',
  },
  {
    id: 'act1-dung-godray-c',
    code: 'D-C',
    category: 'dungeon',
    categoryLabel: 'Dungeons',
    variation: 'Variation C',
    title: 'Sun-Cloud Atrium · Godray Shafts',
    location: 'Act I Procedural Dungeon',
    weatherPhase: 'Unseen-Sun atrium · diffused shafts',
    imagePath: '/src/assets/images/concept_act1_dung_godray_chasm_1798375439741.jpg',
    alt: 'Diablo 1 style angled voxel dungeon atrium beneath an overcast glowing vapor ceiling pouring diagonal volumetric godrays across wet stone stairs, a loot chest, relic dagger, and lightly dressed hero with fairy-lantern P.I.P.',
    summary:
      'High-vaulted procedural dungeon atrium opening toward an overcast glowing mist ceiling—no visible Sun orb—pouring layered golden godrays directly across the chest, relic dagger, wet floor reflection, and hero.',
    wardrobeNote:
      'Hero wears a light sleeveless tunic, utility vest, cropped trousers, wrist wraps, and light boots—zero heavy cloak.',
    reviewPrompt:
      'Ideal atrium lighting template for landmark dungeon rooms and shrine floors—pair this with D-B conduits deeper down?',
    sourceDocId: 'gear-food',
  },
  {
    id: 'act1-dung-crystal-mine',
    code: 'D-D',
    category: 'dungeon',
    categoryLabel: 'Dungeons',
    variation: 'Crystal Mine',
    title: 'Crystal-Vein Mine & Abandoned Tracks',
    location: 'Act I Procedural Dungeon (Mine Tier)',
    weatherPhase: 'Unseen-Sun ceiling shaft · humid puddles',
    imagePath: '/src/assets/images/concept_act1_dung_crystal_mine_1798378917953.jpg',
    alt: 'Diablo 1 style angled isometric 3D voxel dungeon mine with timber beams, curved iron mine-cart rails, rusted ore cart, purple amethyst and golden-amber crystal veins, open wooden chest beside a glowing purple cursed axe, and hero with fairy-lantern P.I.P.',
    summary:
      'Timber-braced mining floor template for Diablo 1–style procedural generation: curved iron rails, rusted ore cart, mixed amethyst and amber crystal light, and a glowing purple-glint cursed axe dropped right beside an open chest under a misty fissure shaft.',
    wardrobeNote:
      'Hero wears a sleeveless tunic, short utility vest, cropped trousers, wrist wraps, and light boots—zero heavy cloak.',
    reviewPrompt:
      'Strong contrast between dark wet stone and glowing cursed drops—ideal template for Act I quarry/mine dungeons.',
    sourceDocId: 'gear-food',
  },
  {
    id: 'act1-dung-fungal-catacombs',
    code: 'D-E',
    category: 'dungeon',
    categoryLabel: 'Dungeons',
    variation: 'Fungal Catacombs',
    title: 'Submerged Fungal Catacombs',
    location: 'Act I Procedural Dungeon (Spore Tier)',
    weatherPhase: 'Drifting spore haze · diffused godrays',
    imagePath: '/src/assets/images/concept_act1_dung_fungal_catacombs_1798378917880.jpg',
    alt: 'Diablo 1 style angled isometric 3D voxel dungeon flooded with ankle-deep dark teal water, mossy stepped stone plinths, glowing cyan and seafoam mushrooms sprouting from arches, glowing amber sword on an altar under golden godrays, distant glowing-eyed stone constructs, and wading hero with P.I.P.',
    summary:
      'Spore-rich flooded catacomb tileset pairing ankle-deep teal water, mossy arches overgrown with cyan/seafoam mushrooms, volumetric godrays over an amber sword pedestal, and eerie glowing-eyed construct silhouettes lurking in the mist.',
    wardrobeNote:
      'Hero wades through ripples in a breathable short-sleeve linen tunic, light harness vest, rolled trousers, and boots.',
    reviewPrompt:
      'Nails moody dungeon tension and enemy silhouette readability inside bioluminescent mist.',
    sourceDocId: 'gear-food',
  },
  {
    id: 'act1-dung-ancient-hatch',
    code: 'D-F',
    category: 'dungeon',
    categoryLabel: 'Dungeons',
    variation: 'Deep Vault',
    title: 'Lower Vault · Tri-Circle Hatch & Coolant Leak',
    location: 'Act I Procedural Dungeon (Deepest Tier)',
    weatherPhase: 'Diffused fissure shaft · coolant spray',
    imagePath: '/src/assets/images/concept_act1_dung_ancient_hatch_1798378918600.jpg',
    alt: 'Diablo 1 style angled isometric 3D voxel vault where cracked medieval stone arches reveal a brushed-titanium sci-fi bulkhead wall with a sealed circular hatch carved with three interlocking rings, leaking glowing cyan coolant pipes, a floating golden relic dagger over a pedestal, and hero with P.I.P.',
    summary:
      'Signature sci-fi reveal floor for deeper Act I runs: cracked medieval stone arches expose a buried brushed-titanium bulkhead with the exact three-interlocking-rings hatch, gushing cyan coolant pipes, amber sconces, and a rare golden relic dagger hovering above the pedestal.',
    wardrobeNote:
      'Hero faces the hatch in a sleeveless tunic, utility belt/vest, cropped trousers, and light sandals/boots.',
    reviewPrompt:
      'Locks down the exact transition look where Act I fantasy dungeon floors crack open into Sector 01 hardware.',
    sourceDocId: 'master-spec',
  },
  {
    id: 'villain-architect-progression',
    code: 'V-A',
    category: 'villain',
    categoryLabel: 'The Architect',
    variation: 'Reveal Stages · Sprite Sheet',
    title: 'Calder Vail · Silent Silhouette → Sovereign Form',
    location: 'Basalt Bridge → White Atrium Threshold',
    weatherPhase: 'Unseen-Sun ceiling · Loop 1 → Loop 6+',
    imagePath: '/src/assets/images/concept_villain_architect_progression_1798380423659.jpg',
    alt: 'Hybrid 2.5D progression plate transitioning from dark wet basalt with cyan mushrooms to pearl-white and gold marble, showing the overarching villain Calder Vail in three stages: shadowy distant silhouette in the arch, crisp tailored pearl-white vest sprite with golden spectacles holding a floating brass tri-circle astrolabe, and hovering Sovereign boss form with rotating wireframe tri-circle halos, cyan-gold voxel shards, and prismatic blade facing the lightly dressed hero',
    summary:
      'Visual arc for the overarching Matrix-Architect-style villain: (Left) silent distant silhouette across early Loops; (Center) face-to-face reveal wearing a tailored pearl-white vest, rolled-sleeve charcoal shirt, golden spectacles, and brass tri-circle astrolabe; (Right) hovering Sovereign boss form with rotating wireframe halos, voxel shards, and prismatic blade.',
    wardrobeNote:
      'Follows the warm-weather rule—sleek sleeveless vest & rolled sleeves instead of a heavy winter trenchcoat.',
    reviewPrompt:
      'Locks down a striking, calm, unforgettable villain silhouette that evolves cleanly across multiple playthroughs.',
    sourceDocId: 'architect-villain',
  },
  {
    id: 'villain-white-atrium-unbound',
    code: 'V-B',
    category: 'villain',
    categoryLabel: 'The Architect',
    variation: 'Unbound Tier · Loot & Realm',
    title: 'The White Atrium & Sovereign Vault',
    location: 'Layer 0 · Beyond the Ceiling (Loop 6+)',
    weatherPhase: 'Infinite milky-gold clouds · Unbound godrays',
    imagePath: '/src/assets/images/concept_villain_white_atrium_unbound_1798380423981.jpg',
    alt: 'Ultra-expansive Hybrid 2.5D vista where cracked dark volcanic arches open onto an endless pearl-white and brushed-gold atrium beneath milky-gold clouds and godrays, featuring monumental floating three-interlocking-rings arches, giant crystal prisms holding miniature mushroom, neon city, and moon worlds, a floating cyan-gold trial obelisk console, glowing wireframe greatsword, gilded halo crown, Prism-Cubes, and tiny lightly dressed hero with twin-halo P.I.P.',
    summary:
      'Post-reveal endgame vista unlocking after engaging Calder Vail: volcanic rock breaks open into the endless White Atrium where floating crystal prisms hold Act I, II, and III slices beneath receding tri-circle arches. Foreground plinths showcase the Trial Obelisk console alongside Sovereign prismatic-gold drops (wireframe greatsword, halo crown, Mk. IV Prism-Cubes) and twin-halo P.I.P.',
    wardrobeNote:
      'Tiny hero stands on gleaming white-and-gold stone beside the trial obelisk, emphasizing staggering endgame scale.',
    reviewPrompt:
      'Visual north star for what blows wide open once the player finally confronts the Architect.',
    sourceDocId: 'architect-villain',
  },
  {
    id: 'villain-countess-key-art',
    code: 'V-C',
    category: 'villain',
    categoryLabel: 'Villains & Finale',
    variation: 'The Countess · Key Art',
    title: 'The Countess · Sovereign Silhouette',
    location: 'Vaulted Obsidian Hall (Beyond Layer 0)',
    weatherPhase: 'Loop 10+ Post-Credits · White-Gold & Crimson',
    imagePath: '/src/assets/images/countess_key_art_1798409978716.jpg',
    alt: 'Painterly gothic anime key art of The Countess standing poised beneath a dark obsidian vaulted archway, wearing a wide-brimmed black velvet hat, high-collared midnight-velvet gown laced in crimson silk and antique gold, silk gloves holding gilt keys, backlit by stark white-gold and arterial crimson light',
    summary:
      'True sovereign power quietly running Calder Vail the entire time. Fuses classic gothic aristocratic poise with short petite stature and bold curvy anime-stylized proportions, holding antique gilt keys beneath a wide-brimmed velvet hat.',
    wardrobeNote:
      'Breaks Seed-Walker’s cozy amber/cyan rule completely—midnight velvet, crimson silk lacing, tarnished gold, and blinding white-gold rim light.',
    reviewPrompt:
      'Does this strike the right contrast between aristocratic elegance and overwhelming Loop 10+ endgame menace?',
    sourceDocId: 'countess-prompts',
    aspect: 'portrait',
  },
  {
    id: 'villain-countess-sprite-ref',
    code: 'V-D',
    category: 'villain',
    categoryLabel: 'Villains & Finale',
    variation: 'The Countess · Sprite Sheet',
    title: 'The Countess · Hybrid 2.5D Boss Sprite Reference',
    location: 'Godot 4 Sprite3D Pipeline',
    weatherPhase: 'Turnaround · Front / Side / Back + Expressions',
    imagePath: '/src/assets/images/countess_sprite_ref_1798409980049.jpg',
    alt: 'Pixel-art character turnaround sprite sheet for The Countess showing front, back, and side views of her short curvy silhouette in a high-collared midnight-velvet gown with crimson lacing, gilt key prop, and two close-up ember-eyed portraits',
    summary:
      'In-game pixel-sprite turnaround reference translating her gothic silhouette, gilt key, crimson lacing, and ember-eyed smile directly into Seed-Walker’s normal-mapped Sprite3D pipeline.',
    wardrobeNote:
      'Retains short stature and readable bold curves so she reads unmistakably even beside taller brass candle-stands.',
    reviewPrompt:
      'Strong silhouette clarity across front, side, and back views—ready to refine into an 8-direction Sprite3D atlas.',
    sourceDocId: 'countess-prompts',
    aspect: 'portrait',
  },
  {
    id: 'villain-countess-archive-portrait',
    code: 'V-E',
    category: 'villain',
    categoryLabel: 'Villains & Finale',
    variation: 'The Countess · Archive Portrait',
    title: 'The Countess · Awakening Close-Up',
    location: 'Echo Archive / Post-Credits Tease',
    weatherPhase: 'Ring Crown Ignition · Obsidian Void',
    imagePath: '/src/assets/images/countess_archive_portrait_1798409980940.jpg',
    alt: 'Dramatic close-up portrait of The Countess tilting her chin beneath a wide-brimmed black velvet hat, porcelain skin lit sharply from below by crimson-gold sparks, ember eyes smiling as a burning geometric ring crown ignites behind her high crimson collar',
    summary:
      'Square portrait card built for the Echo Archive unlock once Loop 10+ completes—catching the exact half-second before the burning crimson-gold ring crown swallows the frame.',
    wardrobeNote:
      'High crimson-and-gold embroidered collar paired with dark velvet hat shadow and burning halo sparks.',
    reviewPrompt:
      'Works cleanly as the square unlock portrait beside Calder Vail’s ledger in the Loop 10+ archive.',
    sourceDocId: 'countess-prompts',
    aspect: 'square',
  },
  {
    id: 'villain-countess-paperweight-hall',
    code: 'V-F',
    category: 'villain',
    categoryLabel: 'Villains & Finale',
    variation: 'SC-53 · Shot 1',
    title: 'The Paperweight & Receiver (…E4 Echo)',
    location: 'Vaulted Obsidian Cathedral',
    weatherPhase: 'Post-Credits Opening · Receiver Clicks Off',
    imagePath: '/src/assets/images/countess_paperweight_hall_1798409979990.jpg',
    alt: 'Wide cinematic gothic hall where a glowing glass sphere hangs between gilded iron ribs holding all three stacked worlds and a tiny pearl-white figure with cracked glasses tethered upward into the dark ceiling, beside a brass receiver plinth and a single white-crimson drop of light',
    summary:
      'Resolves the …E4 echo at the end of Chapter 52 (Open Sky): the brass receiver clicks silent while all three stacked worlds—and Calder Vail himself—hang suspended like a tiny glass paperweight tethered straight upward into her ceiling.',
    wardrobeNote:
      'No character foreground yet—pure architectural dread before she steps out from the arch.',
    reviewPrompt:
      'Immediately flips the warm triumph of Open Sky into cosmic dread without contradicting Vail’s Layer 0 ending.',
    sourceDocId: 'countess-prompts',
    aspect: 'video',
  },
  {
    id: 'villain-countess-awakening-surge',
    code: 'V-G',
    category: 'villain',
    categoryLabel: 'Villains & Finale',
    variation: 'SC-53 · Shot 3',
    title: 'Time Shudders — “The Countess Has Woken.”',
    location: 'Vaulted Obsidian Cathedral (Final Frame)',
    weatherPhase: 'Full Surge · Clock Split & Ring Crown',
    imagePath: '/src/assets/images/countess_awakening_surge_1798409980895.jpg',
    alt: 'Explosive low-angle post-credits frame of The Countess cradling the three-world glass sphere while white-gold and crimson energy erupts from beneath her heels, splitting a giant brass clockface in two, rippling the black floor like water, and igniting a vast crown of concentric burning rings behind her shoulders',
    summary:
      'Climax keyframe for the final page of the novel and Loop 10+ game stinger: her radiance blows open the dark cathedral, ripples the slate like water, splits the gallery clockface backward in time, and freezes floating dust into glowing halos.',
    wardrobeNote:
      'Low-angle framing amplifies her overwhelming aura while preserving her petite stature and bold silhouette.',
    reviewPrompt:
      'Final beat cuts straight from this overexposed crimson-gold bloom to obsidian title card: “The Countess has woken.”',
    sourceDocId: 'countess-prompts',
    aspect: 'video',
  },
  {
    id: 'act1-frontier-spore-mire',
    code: 'F-A',
    category: 'frontier',
    categoryLabel: 'Frontier',
    variation: 'Side Town · Layout A',
    title: 'Spore-Mire · Suspension Canopy',
    location: 'Mid-Frontier (900–1,600 m)',
    weatherPhase: 'Unseen-Sun ceiling · Loop 1 baseline',
    imagePath: '/src/assets/images/concept_act1_sidetown_scale_1798387519065.jpg',
    alt: 'Ultra-expansive Hybrid 2.5D view of Spore-Mire featuring giant glowing cyan mushroom-cap cottages linked by suspension bridges across a colossal basalt canyon with waterfalls, broken aqueducts, and golden godrays',
    summary:
      'Illustrates the huge scale target for randomized Act I side towns: giant carved cyan mushroom-cap cottages linked by rope bridges spanning deep volcanic gorges, while Myra Moss-Thumb and her apprentices stay anchored across every Seed layout morph.',
    wardrobeNote:
      'Villagers cross the bridge decks in sleeveless linen tunics, light vests, sun hats, and sandals.',
    reviewPrompt:
      'Captures how even a "small side town" feels nestled inside an enormous canyon world.',
    sourceDocId: 'act1-frontier',
  },
  {
    id: 'act1-frontier-silt-cross',
    code: 'F-B',
    category: 'frontier',
    categoryLabel: 'Frontier',
    variation: 'Side Town · NEW Hub',
    title: 'Silt-Cross · Triple-Arch Market',
    location: 'Mid-Frontier Crossroads',
    weatherPhase: 'Unseen-Sun ceiling · bustling warm haze',
    imagePath: '/src/assets/images/concept_act1_siltcross_market_1798387533243.jpg',
    alt: '3D MagicaVoxel view of Silt-Cross caravan market town built across three stacked arched stone bridges over a glowing mist chasm, packed with colorful awnings, seafoam and amethyst crystals, and tiny pixel townsfolk beneath golden godrays',
    summary:
      '4th Act I side town serving as the caravan bridge-hub between all other settlements. Maren Silt-Weaver, Jorik Bell, and Lady Vespera’s pop-up booth remain constant whether Silt-Cross rolls Triple-Arch Deck, Rope-Market Web, or Flooded Step-Cross.',
    wardrobeNote:
      'Merchants and travelers wear bright breezy vests, rolled sleeves, cropped trousers, and woven sun hats.',
    reviewPrompt:
      'Sets the warm busy tone for our caravan crossroads and Way-Lantern Pylon hub.',
    sourceDocId: 'act1-frontier',
  },
  {
    id: 'act1-frontier-friendly-camp',
    code: 'F-C',
    category: 'frontier',
    categoryLabel: 'Frontier',
    variation: 'Friendly Camp · Ridge Outpost',
    title: 'Glow-Trail & Survey Ridge Camp',
    location: 'Inner Roads → Gate Approach',
    weatherPhase: 'Unseen-Sun ceiling · cozy safe pocket',
    imagePath: '/src/assets/images/concept_act1_camp_voxel_1798387533244.jpg',
    alt: '3D MagicaVoxel view of a cozy friendly camp on a dark basalt ridge overlooking a vast canyon with distant city bridge and waterfalls, featuring patched canvas tents, campfire stew cauldron, cyan spore planter crates, supply cart, Way-Lantern post, tiny villagers, and a resting purple Geode-Beetle',
    summary:
      'Template for the 7 friendly frontier camps scattered across the 24 km basin: warm lanterns, campfire cooking (Let It Cool cap), herb planter beds, supply carts, and docile Geode-Beetles framed against distant waterfalls and city bridges.',
    wardrobeNote:
      'Camp keepers wear light rolled-sleeve vests, utility belts, wide sun hats, and boots.',
    reviewPrompt:
      'Gives players unmistakable warm safe pockets against monumental canyon horizons.',
    sourceDocId: 'act1-frontier',
  },
  {
    id: 'act1-frontier-enemy-hold',
    code: 'F-D',
    category: 'frontier',
    categoryLabel: 'Frontier',
    variation: 'Enemy Hold · Gate Perimeter',
    title: 'Fortified Hold Ringing Dungeon Gate',
    location: 'Outer Gate Rings (G-A / G-B / G-C)',
    weatherPhase: 'Coolant crack glow · high-density ring',
    imagePath: '/src/assets/images/concept_act1_enemy_hold_1798387519913.jpg',
    alt: '3D MagicaVoxel vista of a dangerous enemy stronghold on dark wet basalt terraces with rusted rail barricades, obsidian spikes, toxic teal spore vents, Spore-Hulk, Basalt Stalkers, Shard-Mantises, and Ruin-Sentinel ringing a colossal distant cracked dungeon gate under golden godrays',
    summary:
      'Shows how the 7 enemy camps and fortified holds cluster densely around the 3 initial dungeon gates (G-A, G-B, G-C), combining iron barricades, toxic spore vents, and readable Hybrid 2.5D enemy silhouettes guarding the final approach.',
    wardrobeNote:
      'Distinct high-contrast monster silhouettes read immediately against dark wet basalt.',
    reviewPrompt:
      'Establishes the escalating danger gradient as you travel out from Geode-Hearth toward dungeon gates.',
    sourceDocId: 'act1-frontier',
  },
  {
    id: 'novel-jacket-front',
    code: 'NJ-A',
    category: 'jackets',
    categoryLabel: 'Book Jackets',
    variation: 'Front Cover',
    title: 'Seed-Walker · Hardcover Front Jacket',
    location: 'Companion Novel · Three-Layer Ascent',
    weatherPhase: 'Geode-Hearth → New Babel → Moon',
    imagePath: '/src/assets/images/novel_jacket_front_1798406016645.jpg',
    alt: 'Hardcover front book cover art for Seed-Walker showing the voxel hero with notched pickaxe and glowing fairy-lantern P.I.P. ascending from golden Geode-Hearth godrays through neon skyscrapers toward a silver Moon framed by pearl-and-gold tri-circle arches beneath the embossed gold title SEED-WALKER',
    summary:
      'Flagship vertical front cover uniting the entire companion novel in one climb: Gamer and P.I.P. on wet Geode-Hearth basalt gazing upward through New Babel’s neon-rain skyline toward Crater-01 and the pearl-gold Tri-Circle arches.',
    wardrobeNote:
      'Matches locked warm-weather canon: light utility vest, rolled sleeves, amber goggles on brow, scarred starter pickaxe.',
    reviewPrompt:
      'Title placement, silhouette contrast, and vertical arc feel print-ready—want an author line or subtitle reserved beneath the title?',
    sourceDocId: 'master-spec',
    aspect: 'portrait',
  },
  {
    id: 'novel-jacket-back',
    code: 'NJ-B',
    category: 'jackets',
    categoryLabel: 'Book Jackets',
    variation: 'Back Cover',
    title: 'Seed-Walker · Hardcover Back Jacket',
    location: 'Layer 0 · White Atrium Overlook',
    weatherPhase: 'Milky-gold haze · Blurb negative space',
    imagePath: '/src/assets/images/novel_jacket_back_1798406016386.jpg',
    alt: 'Hardcover back book cover art showing floating crystal prisms containing cavern, neon city, and moon worlds above hovering golden spectacles and a tri-circle seal, with generous dark-amber negative space for jacket copy and a foreground ledge holding the chipped pickaxe, spore-smudged clay mug, and empty needleless brass compass',
    summary:
      'Paired back jacket anchored by generous negative space for synopsis blurbs. Features the three suspended world prisms, Calder Vail’s hovering Golden Spectacles over the tri-circle seal, and all three narrative relics along the ledge—including the properly empty needleless compass (CL-18) and glowing spore-smudged clay mug (CL-17).',
    wardrobeNote:
      'No character figure—keeps back-cover typography clean while foreshadowing the White Atrium reveal.',
    reviewPrompt:
      'Ready to typeset back-cover synopsis copy and optional barcode block inside the calm dark-amber middle band.',
    sourceDocId: 'architect-villain',
    aspect: 'portrait',
  },
  {
    id: 'novel-jacket-inner-front',
    code: 'NJ-C',
    category: 'jackets',
    categoryLabel: 'Book Jackets',
    variation: 'Inner Jacket · Front',
    title: 'Vertical Spine Cutaway Endpaper',
    location: 'SUB-LEVEL B → A → ORBITAL CAP',
    weatherPhase: 'Archival gold & cyan foil blueprint',
    imagePath: '/src/assets/images/novel_jacket_inner_front_1798406017369.jpg',
    alt: 'Collector edition inner book jacket endpaper illustration in brushed gold and cyan ink on warm pearl parchment depicting the three stacked worlds—Geode-Hearth cavern, New Babel city, and lunar Crater-01 dome—linked vertically by one continuous glowing cyan root-and-coolant line beneath interlocking tri-circle arches',
    summary:
      'Front endpaper / inner jacket plate mapping the entire vertical spine as a master cartographer’s cross-section: Geode-Hearth → New Babel → Crater-01 connected by the single glowing Spore-Mire / Canopy / Hydro-Dome living coolant filament (CL-05 & CL-06).',
    wardrobeNote:
      'Clean archival foil palette—zero readable clutter text, framed by subtle tri-circle corner seals and compass rose.',
    reviewPrompt:
      'Pairs naturally opposite the table of contents or opening prologue (INT-01: Before the Light).',
    sourceDocId: 'master-spec',
    aspect: 'portrait',
  },
  {
    id: 'novel-jacket-inner-back',
    code: 'NJ-D',
    category: 'jackets',
    categoryLabel: 'Book Jackets',
    variation: 'Inner Jacket · Rear',
    title: 'Keepsakes & Relics Endpaper',
    location: 'Amber Flagon Oak / White Atrium Border',
    weatherPhase: 'Amber godray flat-lay tableau',
    imagePath: '/src/assets/images/novel_jacket_inner_back_1798406019155.jpg',
    alt: 'Overhead flat-lay collector endpaper illustration on dark weathered oak framed in gold showing the notched starter pickaxe, chipped stoneware mug glowing with cyan spore resin, brass Hearth-Spool with mint quartz wire, folded honey-bun parchment wrap, worn brass button, three glowing Data-Cubes, cracked golden spectacles, and twin-halo lantern emblem',
    summary:
      'Rear endpaper flat-lay uniting the companion novel’s emotional spine: Bram’s notched starter pickaxe, Saffron’s spore-smudged mug, brass Hearth-Spool, folded honey-bun wrap, Toby’s brass button, all three Data-Cubes (Brass, notched Alloy, Prism), cracked left-lens Golden Spectacles (SC-50), and Unbound twin-halo P.I.P.',
    wardrobeNote:
      'Final-print polish note: erase the tiny red/blue needle inside the compass during print prep so it matches CL-18 (needleless).',
    reviewPrompt:
      'Ideal rear flap or closing endpaper plate right after SC-52 (Open Sky).',
    sourceDocId: 'loops-inventory',
    aspect: 'portrait',
  },
  {
    id: 'novel-jacket-full-wrap',
    code: 'NJ-E',
    category: 'jackets',
    categoryLabel: 'Book Jackets',
    variation: 'Full Wrap Spread',
    title: 'Hardcover Dust Jacket · Full Wrap (Back · Spine · Front)',
    location: 'Complete Print Layout Preview',
    weatherPhase: 'Continuous horizon · Milky-gold → Starlight',
    imagePath: '/src/assets/images/novel_jacket_full_wrap_1798406020259.jpg',
    alt: 'Flat panoramic wraparound hardcover dust jacket spread showing the back cover archway with three floating world prisms and glowing spectacles on the left, a dark obsidian-and-gold spine stamped with the interlocking tri-circle seal and tiny lantern in the center, and the front cover hero ascending from Geode-Hearth toward neon spires and moon under SEED-WALKER on the right',
    summary:
      'Panoramic wrap-around concept showing how back cover, obsidian-and-gold spine (tri-circle crest + tiny P.I.P. lantern dot), and front cover connect seamlessly under one continuous sky.',
    wardrobeNote:
      'Flat 16:9 press concept—keeps spine text clean for final vertical typography typesetting.',
    reviewPrompt:
      'Strong shelf presence—confirm spine width and whether to swap the right-panel front scene for NJ-A in final layout.',
    sourceDocId: 'master-spec',
    aspect: 'video',
  },
  {
    id: 'act1-worldboss-lantern-back',
    code: 'WB-1',
    category: 'bosses',
    categoryLabel: 'World Bosses',
    variation: 'Act I · Benign Giant',
    title: 'Old Lantern-Back (Mountain Silt-Turtle)',
    location: 'Act I Outer Basin · Reflecting River Weir',
    weatherPhase: 'Unseen-Sun ceiling · Loop 1 golden godrays',
    imagePath: '/src/assets/images/act1_boss_lantern_back_1798410644123.jpg',
    alt: 'Wide Hybrid 2.5D voxel render of Old Lantern-Back, a mountain-sized ancient Silt-Turtle whose mossy amethyst-veined shell carries crumbling aqueduct arches, turquoise waterfalls, swaying brass lanterns, and fluttering golden Lantern-Moths under diffused golden godrays',
    summary:
      'Completes the missing Act I benign World Boss visual: a colossal mossy, amethyst-veined Silt-Turtle carrying crumbling medieval aqueducts, cascading turquoise waterfalls, swaying brass lanterns, and golden Lantern-Moths.',
    wardrobeNote:
      'Tiny scale-reference adventurer stands on the dark wet foreground stone holding a warm lantern.',
    reviewPrompt:
      'Nails peaceful monumental awe—should players be able to climb onto its lower shell ledges to harvest rare moss & crystal nodes?',
    sourceDocId: 'act1-sprites-part2',
    aspect: 'video',
  },
  {
    id: 'act1-worldboss-monsoon-herdking',
    code: 'WB-2',
    category: 'bosses',
    categoryLabel: 'World Bosses',
    variation: 'Act I · Loop 2+ Storm',
    title: 'The Monsoon Herd-King',
    location: 'Act I Volcanic Basin · Monsoon Surge',
    weatherPhase: 'Loop 2+ Misplaced Monsoon + godrays',
    imagePath: '/src/assets/images/act1_boss_monsoon_herdking_1798410644010.jpg',
    alt: 'Dramatic wide Hybrid 2.5D voxel render of The Monsoon Herd-King fusing sharp translucent amethyst Shard-Mantis scythe arms with broad teal Spore-Hulk mushroom shoulders crackling with lightning amid diagonal tropical monsoon rain slashing through golden godrays, while the tiny hero dodges an amber ground telegraph',
    summary:
      'Completes the missing Act I hostile World Boss visual: a storm-crowned alpha fusing amethyst Shard-Mantis scythes with bloated teal Spore-Hulk shoulders and lightning-charged rain-vent ridges during Loop 2+ Misplaced Monsoon.',
    wardrobeNote:
      'Hero dodges cleanly in breathable sleeveless vest and cropped trousers; amber crack telegraph pops sharply over wet basalt.',
    reviewPrompt:
      'Great read of the glowing floor telegraph right beneath diagonal monsoon rain—keeps boss readability effortless.',
    sourceDocId: 'act1-sprites-part2',
    aspect: 'video',
  },
  {
    id: 'act2-worldboss-leviathan-09',
    code: 'A2-WB',
    category: 'bosses',
    categoryLabel: 'World Bosses',
    variation: 'Act II · Drowned Turnpike',
    title: 'Leviathan-09 (Surface Run · Phase 1)',
    location: 'The Drowned Turnpike (−40 m → 0 m)',
    weatherPhase: 'Sunset chop · bioluminescent neon tide',
    imagePath: '/src/assets/images/act2_boss_leviathan_09_1798410648474.jpg',
    alt: 'Monumental wide Hybrid 2.5D voxel render of Leviathan-09, half glowing cyan-plated mythic sea serpent and half rusted barnacled battleship hull with glowing porthole ribs, smashing through half-submerged concrete highway overpasses while a tiny voxel speedboat weaves past glowing neon mines',
    summary:
      'Flagship Act II World Boss: half bioluminescent sea-serpent, half rusted battleship hull dragging massive anchor chains through sunken highway spans, hiding gleaming Strato-Core titanium hardware beneath mythic scales (revealed via Era-Shift in Phase 3).',
    wardrobeNote:
      'Tiny hero pilots Hydro-Sub / speedboat craft carving bright white wake around green neon mines and red harbor buoys.',
    reviewPrompt:
      'Instant iconic Act II silhouette—sets up both the Phase 2 trench dive and the Phase 3 hardware peel reveal.',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act2-map-new-babel',
    code: 'A2-M',
    category: 'act2',
    categoryLabel: 'Act II · Overworld',
    variation: 'Main Town Panorama',
    title: 'New Babel · Wet Neon Meets Buried Stone',
    location: 'Downtown New Babel (0 m → +60 m)',
    weatherPhase: 'Humid sunset dusk · light neon drizzle',
    imagePath: '/src/assets/images/act2_map_new_babel_1798410646236.jpg',
    alt: 'Ultra-expansive Hybrid 2.5D voxel panorama of New Babel built around a flooded bay where modern towers rise around floating medieval stone wizard keeps, glowing crosswalks, ramen food-truck stalls, The Neon Flagon corner tavern with amber mug icon, curving Sky-Tram monorail, and rooftop greenhouses under a crescent moon',
    summary:
      'Main Act II city anchor uniting every landmark in one horizon: The Neon Flagon corner tavern, Safira’s steaming ramen truck, curved Sky-Tram monorail, floating carved-stone wizard keeps across the bay, and rooftop greenhouses aimed at the crescent moon.',
    wardrobeNote:
      'Pedestrians cross rain-slicked plazas in lightweight streetwear vests, cropped jackets, and rolled sleeves.',
    reviewPrompt:
      'Captures the “ages forward from Act I without forgetting stone underneath” identity immediately.',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act2-side-canopy-roofs',
    code: 'A2-S',
    category: 'act2',
    categoryLabel: 'Act II · Overworld',
    variation: 'Side District + G2-B Gate',
    title: 'The Canopy-Roofs & Glass Conservatory',
    location: 'High Skyline (+60 m → +240 m)',
    weatherPhase: 'Golden-lavender dusk · emerald glass glow',
    imagePath: '/src/assets/images/act2_canopy_roofs_vista_1798410647122.jpg',
    alt: 'Elevated Hybrid 2.5D voxel vista of The Canopy-Roofs featuring skyscraper rooftops linked by rope bridges, glowing emerald greenhouses, medieval stone arches reclaimed by vines, shattered-glass Conservatory dome, moon-aimed relay dishes, neon Roof-Pigeons, jagged Robo-Crows, and hero beside a cyan hygrometer pedestal and white companion drone',
    summary:
      'Elevated Act II district framing both traversal and the G2-B dungeon gate: swaying rope bridges, neon Roof-Pigeons vs. black-metal Robo-Crows, the glowing brass hygrometer pedestal, and relay dishes beaming upward toward Crater-01.',
    wardrobeNote:
      'Hero stands in teal flight vest beside P.I.P.’s white matte HUD-drone form.',
    reviewPrompt:
      'Strong vertical contrast against New Babel’s flooded streets—clean framing for the G2-B Conservatory entrance.',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act2-bestiary-lineup',
    code: 'A2-C',
    category: 'act2',
    categoryLabel: 'Act II · Overworld',
    variation: 'Bestiary Lineup (12 Species)',
    title: 'Act II Wilds & District Creatures',
    location: 'New Babel · Crosswalks to Turnpike',
    weatherPhase: 'Humid sunset skyline · scale reference',
    imagePath: '/src/assets/images/act2_bestiary_lineup_1798410648820.jpg',
    alt: 'Hybrid 2.5D creature lineup sheet showing six benign Act II pixel-sprite creatures on the left (Roof-Pigeon, Puddle-Koi, Cable-Gecko, Lantern-Snail, Tram-Moth, Scrap-Crab), hero in cropped teal flight jacket with white HUD drone in center, and six malevolent threats on the right (Robo-Crow, Fare-Hound, Asphalt Mimic, Fog-Drifter, Rivet-Golem, Static-Courier)',
    summary:
      'Full 12-species Act II silhouette check flanking the Overworld hero and HUD-drone P.I.P. Benign fauna stay bright, rounded, and warm; threats read sharp, angular, rusted, or glitching at a glance.',
    wardrobeNote:
      'Production cleanup note: strip the tiny baked-in bottom text labels (“Flight Jacker” typo on hero) when slicing into Sprite3D atlases.',
    reviewPrompt:
      'Love the Puddle-Koi, license-plate Scrap-Crab, turnstile Fare-Hound, and rebar Asphalt Mimic silhouettes!',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act2-var-new-babel-past',
    code: 'A2-P',
    category: 'act2',
    categoryLabel: 'Act II · Overworld',
    variation: 'Era-Shift · Past (Fantasy)',
    title: 'New Babel · Past Fantasy Shift',
    location: 'Same Harbor Layout (Bridget’s Workbench)',
    weatherPhase: 'Era-Shift: Past · Golden lantern haze',
    imagePath: '/src/assets/images/act2_var_new_babel_past_1798410782386.jpg',
    alt: 'Wide Hybrid 2.5D voxel panorama showing New Babel shifted into its Past fantasy state: candlelit carved stone watchtowers and viaducts over the bay, bubbling brass cauldron soup stall, glowing brass mug tavern sign, wooden aqueduct trolley, and two faint peeling glass skyscrapers behind',
    summary:
      'Shows the exact New Babel bay peeled backward into medieval fantasy via Era-Shift—watchtowers, brass cauldrons, wooden trestle carts, and a glowing brass mug sign, with two glass towers subtly peeling in the mist behind.',
    wardrobeNote:
      'Citizens swap streetwear jackets for breathable sleeveless linen tunics, vests, and rolled trousers.',
    reviewPrompt:
      'Unmistakable visual proof that Past, Present, and Future share one continuous physical footprint.',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act2-var-new-babel-future',
    code: 'A2-F',
    category: 'act2',
    categoryLabel: 'Act II · Overworld',
    variation: 'Era-Shift · Future (Sci-Fi)',
    title: 'New Babel · Future Titanium Shift',
    location: 'Same Harbor Layout (Lunar Chrono-Core)',
    weatherPhase: 'Era-Shift: Future · Crisp pearl-indigo',
    imagePath: '/src/assets/images/act2_var_new_babel_future_1798410783043.jpg',
    alt: 'Wide Hybrid 2.5D voxel panorama showing New Babel shifted into its Future sci-fi server-chassis state: spotless matte-white brushed titanium monoliths with cyan light strips, holographic display frames, mag-lev Sky-Tram pods, and concentric tri-circle arches framing a pale crescent moon',
    summary:
      'The opposite Era-Shift extreme on the same city layout: concrete strips away to matte-white titanium monoliths, glowing mag-lev Sky-Tram pods, holo-ads, and clean concentric tri-circle arches framing the Moon.',
    wardrobeNote:
      'Minimalist charcoal-and-teal vests keep pedestrian silhouettes razor-readable over pearl-white decks.',
    reviewPrompt:
      'Bridges Act II directly into Act III’s Crater-01 and White Atrium architectural language.',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act2-var-monsoon-static',
    code: 'A2-W',
    category: 'act2',
    categoryLabel: 'Act II · Overworld',
    variation: 'Displaced Weather · Loop 2–5',
    title: 'New Babel · Monsoon & Static Tempest',
    location: 'Downtown New Babel (Storm Drift)',
    weatherPhase: 'Loop 2–5 · Misplaced Monsoon + Static',
    imagePath: '/src/assets/images/act2_var_monsoon_static_1798410784462.jpg',
    alt: 'Dramatic wide Hybrid 2.5D voxel storm scene of New Babel battered by diagonal warm monsoon rain, roaring waterfalls pouring off highway overpasses, amber and electric-cyan lightning arcing between wizard spires and relay dishes, and glitching Robo-Crows in foreground mist',
    summary:
      'Shows how Displaced Weather transforms New Babel across Loops 2–5 without rebuilding geometry: highway grates burst into waterfalls, amber/cyan lightning splits thunderclouds above wizard spires, and Robo-Crows glitch mid-flight.',
    wardrobeNote:
      'Warm coral and amber tavern windows hold inviting refuge contrast straight through blue-teal storm haze.',
    reviewPrompt:
      'Makes every return visit on Loop 2–5 feel electrified and unmistakably escalated from Loop 1 dusk.',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act2-var-under-bridge-sub-a',
    code: 'A2-UB',
    category: 'act2',
    categoryLabel: 'Act II · Overworld',
    variation: 'Side District · SUB-LEVEL A',
    title: 'Under-Bridge Drydock & Tri-Circle Bulkhead',
    location: 'Beneath Highway Piers (−10 m → +20 m)',
    weatherPhase: 'Warm welding lamps vs. cyan coolant leak',
    imagePath: '/src/assets/images/act2_var_under_bridge_sub_a_1798410785133.jpg',
    alt: 'Atmospheric Hybrid 2.5D voxel render of the Under-Bridge Drydock beneath huge concrete highway piers spanning dark harbor water, showing a warm welding bay over a hover-skiff, glowing double-wrench workbench, and a colossal brushed-titanium blast bulkhead etched with three interlocking rings leaking cyan coolant into the tide',
    summary:
      'Locks down the Vance cousin chop-shop and vertical spine reveal: Kade’s warm-lit hover-skiff gantry and glowing double-wrench bench sit right beside the gleaming brushed-titanium SUB-LEVEL A bulkhead pouring cyan coolant into the harbor.',
    wardrobeNote:
      'Two rolled-sleeve mechanics stand out sharply against warm orange spark light and cool teal bay water.',
    reviewPrompt:
      'Iconic tri-circle bulkhead match linking Act I’s Cinder-Shelf (SUB-LEVEL B) straight up toward the Moon (ORBITAL CAP).',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act2-var-drowned-turnpike-g2c',
    code: 'A2-G2C',
    category: 'act2',
    categoryLabel: 'Act II · Overworld',
    variation: 'Dungeon Gate · G2-C & Siren-02',
    title: 'The Drowned Turnpike Vault & Siren-02',
    location: 'Rift-Sea Trench (−40 m → 0 m)',
    weatherPhase: 'Twilight harbor fog · pre-Compression echo',
    imagePath: '/src/assets/images/act2_var_drowned_turnpike_g2c_1798410786212.jpg',
    alt: 'Haunting wide Hybrid 2.5D voxel render of the Drowned Turnpike half-submerged highway spans, buzzing billboards, bobbing cyan-amber harbor buoys, a glowing cyan Toll-Booth Plinth beside the tiny hero and white drone, and the towering barnacle-draped naval clock-tower Buoy-Warden Siren-02 rising behind the flooded vault arch',
    summary:
      'Establishes Act II’s eerily quiet aquatic dungeon threshold: submerged six-lane overpasses, pulsing harbor buoys, the glowing Toll-Booth Plinth console, and barnacled naval clock-tower boss Buoy-Warden “Siren-02” anchored in titanium chains.',
    wardrobeNote:
      'Texture polish note: touch up the baked arch stencil from “B2-C” to “G2-C” during final asset prep.',
    reviewPrompt:
      'Strong sense of sunken scale and hush—sets up the pre-Compression broadcast tape reveal perfectly.',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act2-var-loop10-countess-rift',
    code: 'A2-L10',
    category: 'act2',
    categoryLabel: 'Act II · Overworld',
    variation: 'Loop 10+ · Sky Fracture (G2-D)',
    title: 'Sky-Elevator Anchor & The Countess Rift',
    location: 'Central Harbor Pier (Loop 10+ Drift)',
    weatherPhase: 'Post-Loop-10 · countess_awakened = true',
    imagePath: '/src/assets/images/act2_var_loop10_countess_rift_1798410785762.jpg',
    alt: 'Ominous wide Hybrid 2.5D voxel panorama of New Babel after Loop 10+ awakening: a stark frosted-white Sky-Elevator Anchor tower etched with three interlocking rings piercing straight up into swirling obsidian-and-crimson clouds framing a giant ghostly shattered brass clockface behind the pale moon, reflecting crimson light across wet crosswalks while warm amber tavern windows stay lit below',
    summary:
      'Shows how New Babel itself visually evolves once Loop 10+ sets countess_awakened = true: the frosted-white G2-D Sky-Elevator Anchor pierces obsidian-crimson storm clouds beneath a ghostly shattered brass clockface while warm hearth windows glow bravely below.',
    wardrobeNote:
      'Zero extra geometry needed—pure skybox, G2-D pillar reveal, and crimson reflection shader swap.',
    reviewPrompt:
      'Gives veteran players an unforgettable visual reward on Loop 10+ every time they revisit New Babel.',
    sourceDocId: 'act2-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act3-map-crater-01',
    code: 'A3-M',
    category: 'act3',
    categoryLabel: 'Act III · The Moon',
    variation: 'Main Hub Panorama',
    title: 'Crater-01 Outpost & Seed Engine Monolith',
    location: 'Crater-01 Orbital Basin (0 m → +80 m)',
    weatherPhase: 'Loop 1 vacuum silence · crimson base frost',
    imagePath: '/src/assets/images/act3_map_crater_01_1798410899175.jpg',
    alt: 'Ultra-expansive 3D MagicaVoxel panorama of Crater-01 Outpost inside a silver lunar impact crater with matte-white and brushed-gold pressurized walkways, warm amber-lit Zero-G Flagon curved viewport, soaring titanium launch rails aimed toward a glowing pixelated blue Earth, yellow spherical beacon drones, and the floating obsidian Seed Engine monolith veined with gold and crimson glitch-frost',
    summary:
      'Core Act III hub anchor tying the entire lunar chassis into one shot: Zero-G Flagon glowing amber beside the plaza, Bay-88 launch rails rising toward pixelated Earth, spherical beacon drones, and the colossal obsidian Seed Engine monolith veined with gold and crimson glitch-frost.',
    wardrobeNote:
      'Explorers wear sleek matte-white and brushed-gold orbital rigs against stark silver regolith.',
    reviewPrompt:
      'Immediately flips from New Babel’s humid neon dusk to breath-quiet vacuum vs. warm pressurized amber shelter.',
    sourceDocId: 'act3-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act3-side-hydro-dome-g3a',
    code: 'A3-S',
    category: 'act3',
    categoryLabel: 'Act III · The Moon',
    variation: 'Side Sector + G3-A Gate',
    title: 'The Hydro-Dome & Coolant Vault Annex',
    location: 'Upper Crater Rim (+80 m → +260 m)',
    weatherPhase: 'Zero-G bio-haze · Living Cooling Circuit',
    imagePath: '/src/assets/images/act3_side_hydro_dome_g3a_1798410899671.jpg',
    alt: 'Elevated 3D MagicaVoxel vista inside the soaring cracked geodesic glass Hydro-Dome on the Moon featuring weightless soil spheres overgrown with glowing cyan and emerald mushrooms, gold sunlamp rings, glowing cyan coolant pipes, translucent Spore-Drifter jellyfish, origami Orbital Terns, pixelated Earth outside the cracked glass, and a frosted pressure wheel console before the G3-A vault door',
    summary:
      'Visual proof of the Living Cooling Circuit linking Spore-Mire → Canopy-Roofs → Hydro-Dome: floating mushroom soil spheres pipe cyan coolant straight down beneath gold sunlamp rings while Spore-Drifters and Orbital Terns drift past the frosted G3-A pressure wheel console.',
    wardrobeNote:
      'Apex hero in white-and-gold suit stands beside P.I.P.’s upgraded pearl-white golden-halo drone.',
    reviewPrompt:
      'Cleanly unites sci-fi scale with cozy glowing flora—sets up Blight-Sphere “Mycelium-09” inside G3-A.',
    sourceDocId: 'act3-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act3-sea-of-static-g3c',
    code: 'A3-ST',
    category: 'act3',
    categoryLabel: 'Act III · The Moon',
    variation: 'Side Sector + G3-C Gate',
    title: 'The Sea of Static & Master Buoy Terminal',
    location: 'Lower Impact Basin (−60 m → 0 m)',
    weatherPhase: 'Liquid-crystal mirror · D4–A4–F#4–E4',
    imagePath: '/src/assets/images/act3_sea_of_static_g3c_1798410902049.jpg',
    alt: 'Haunting wide 3D MagicaVoxel vista across The Sea of Static liquid-crystal lunar basin with half-submerged titanium server racks, crooked satellite dishes, cyan Relay-Fireflies, floating brass master clock buoys pulsing golden-cyan rings, foreground sonar bell encased in glass, monumental vaulted G3-C arch, and glowing pixelated blue Earth on the horizon',
    summary:
      'Replaces ocean water with a haunting mirror-like liquid-crystal data basin where master clock buoys broadcast D4–A4–F#4–E4 across sunken server racks and crooked dishes. Foreground brass sonar bell unlocks G3-C (The Drift-Chorus).',
    wardrobeNote:
      'Stark silver-cyan reflections frame the tiny white-and-gold hero and golden-halo P.I.P. unmistakably.',
    reviewPrompt:
      'Gives Act III its quietest, most hauntingly musical vista before the Echo-Vex duel.',
    sourceDocId: 'act3-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act3-bestiary-lineup',
    code: 'A3-C',
    category: 'act3',
    categoryLabel: 'Act III · The Moon',
    variation: 'Bestiary Lineup (12 Species)',
    title: 'Act III Lunar Wilds & Glitch Threats',
    location: 'Crater-01 · Hydro-Dome to Static Sea',
    weatherPhase: 'Clean zero-text sprite scale sheet',
    imagePath: '/src/assets/images/act3_bestiary_lineup_1798410902204.jpg',
    alt: 'Clean Hybrid 2.5D voxel pixel-art creature lineup sheet across a silver lunar ridge under stars and pixelated blue Earth with zero text: six friendly creatures left (Zero-G Spore-Drifter, Silver Dust-Mite, Relay-Firefly, Cable-Leech, Orbital Tern, Memory-Moth), Apex hero and golden-halo P.I.P. center, and six hostile creatures right (Static-Wisp, Rogue Welder, Buffer-Hound, Null-Turret, Frost-Mantis, Corrected Echo)',
    summary:
      'Complete 12-species Act III lunar silhouette lineup with zero baked text—ready for direct Sprite3D slicing. Friendly species glow soft cyan/origami-white/warm amber; threats shift sharply to crimson static, wireframe decay, white-gold defense pods, and obsidian frost.',
    wardrobeNote:
      'Center Apex Hero wears matte-white & brushed-gold plating with cyan plasma pickaxe-blade beside golden-halo P.I.P.',
    reviewPrompt:
      'Strong visual continuity echoing earlier acts (Buffer-Hound ↔ Fare-Hound, Frost-Mantis ↔ Shard-Mantis).',
    sourceDocId: 'act3-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'act3-inst-zerog-flagon',
    code: 'A3-I',
    category: 'act3',
    categoryLabel: 'Act III · The Moon',
    variation: 'Instanced Hub Cutaway',
    title: 'The Zero-G Flagon · Orbital Cantina',
    location: 'Crater-01 Promenade Ring (Airlock Instance)',
    weatherPhase: 'Warm filament refuge vs. vacuum silence',
    imagePath: '/src/assets/images/act3_inst_zerog_flagon_1798410904084.jpg',
    alt: 'Cozy 3D MagicaVoxel cutaway interior diorama of The Zero-G Flagon orbital cantina on the Moon with curved matte-white and brushed-gold hull, oak bar counter bolted onto titanium decking, glowing warm amber filament bulbs, floating liquid-sphere drinks, holographic Curator, quiet recessed Echo-Vex audio-log booth on the right, and giant arched viewport framing the pixelated blue Earth',
    summary:
      'Completes the three-act tavern footprint rhyme (Amber Flagon → Neon Flagon → Zero-G Flagon). Dark oak counter inlay sits absurdly bolted onto brushed lunar titanium beneath glowing amber bulbs, with the holographic Curator, floating drinks, Earth viewport, and recessed Echo-Vex audio-log booth.',
    wardrobeNote:
      'Holographic silver-violet Curator contrasts warmly against the white-and-gold traveler at the magnetic barstool.',
    reviewPrompt:
      'Nails the exact “step through the airlock into cozy familiar warmth” relief before the 60-second finale.',
    sourceDocId: 'act3-hubs',
    aspect: 'video',
  },
  {
    id: 'act3-worldboss-echo-vex',
    code: 'A3-WB',
    category: 'bosses',
    categoryLabel: 'World Bosses',
    variation: 'Act III · Final Boss Duel',
    title: 'Echo-Vex vs. Starfighter Space Form',
    location: 'Seed Engine Perimeter & Sea of Static',
    weatherPhase: 'Phase 2 Skim · crimson glitch surge',
    imagePath: '/src/assets/images/act3_boss_echo_vex_1798410903368.jpg',
    alt: 'Explosive wide Hybrid 2.5D voxel boss battle skimming above the mirror-like Sea of Static beneath the obsidian Seed Engine monolith dripping crimson glitch-frost: on the left the Hero transformed into a sleek white-and-gold Starfighter Rocket Mech carving a bright cyan plasma wake, clashing with hovering Echo-Vex wearing a tattered crimson-black coat dissolving into glowing red wireframe legs, cracked cyan visor, and twin jagged crimson-cyan energy blades',
    summary:
      'Completes the World Boss showcase across all three acts! Phase 2 of the Act III finale pits the Hero’s humanoid white-and-gold Starfighter / Rocket Mech skimming cyan wake across the Sea of Static against Echo-Vex dissolving into crimson wireframe beneath the glitch-frosted Seed Engine.',
    wardrobeNote:
      'Instant silhouette clarity between bright white-gold/cyan Hero form and jagged crimson-wireframe Echo-Vex.',
    reviewPrompt:
      'Strong dramatic payoff linking the opening rival arc straight into the 60-Second Seed Migration climax.',
    sourceDocId: 'act3-world-art-prompts',
    aspect: 'video',
  },
  {
    id: 'ui-wilds-pip-guide',
    code: 'UI-1',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Option A+B Hybrid · Wilds HUD',
    title: 'Wide Wilds HUD & P.I.P. Lantern-Line Guide',
    location: 'Act I Canyon Horizon (24 km Basin)',
    weatherPhase: 'Unseen-Sun ceiling · Loop 2 calm mist',
    imagePath: '/src/assets/images/ui_wilds_pip_guide_1798412734058.jpg',
    alt: 'Hybrid diegetic brass-and-slate HUD over a sweeping Act I voxel canyon with four separated HP/MP/ST/CHR bars, brass Hearth-Spool reel, compact hotbar with quick-tabs, and P.I.P. fairy-lantern projecting a golden floor chevron ribbon with a subtle upward visor compass arc',
    summary:
      'Direction mockup locking the Diegetic Field-Pack (A-leaning) + Accessible Quick-Tabs (B) blend: 4 strictly separated resource pools beside the Hearth-Spool reel, Era-Shift/Rig/Chrono hotbar, bottom quick-tabs, and P.I.P.’s signature Lantern-Line & Visor Compass (with ▲ elevation notch). Small baked labels are illustrative only.',
    wardrobeNote:
      'Hero wears sleeveless breathable tunic, cropped trousers, light boots, and starter visor matching Act I warm-weather canon.',
    reviewPrompt:
      'How does the weight and balance feel between the diegetic brass panels, wide canyon breathing room, and P.I.P.’s glowing floor ribbon?',
    sourceDocId: 'ui-ux-pip-guide',
    aspect: 'video',
  },
  {
    id: 'ui-paper-doll-implants',
    code: 'UI-2',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Live Paper-Doll Stage',
    title: '14+2 Gear, Hand Polarity & 11 Implants',
    location: 'Overlay (Amber Flagon Background)',
    weatherPhase: 'Act I brass-and-slate translucent glass',
    imagePath: '/src/assets/images/ui_paper_doll_implants_1798412735541.jpg',
    alt: 'Game inventory UI showing a Live Paper-Doll Stage hero surrounded by armor, weapon, and left/right hand polarity ring slots with anchor pips and geometric sockets alongside a 24-slot backpack grid, Mk. I Data-Cube, and 11-part anatomical implant blueprint over a Resonance Load bar',
    summary:
      'Flagship Live Paper-Doll Stage concept spotlighting visible layered cosmetics, automatic carryover anchor checkmarks, Left/Right Hand Polarity rings, colorblind-safe socket shapes, 24-slot backpack with Data-Cube tray, and the 11-part Body Implant blueprint + Stable/Hum/Beacon Resonance Load gauge. Small AI text typos are illustrative placeholder copy.',
    wardrobeNote:
      'Clean full-height articulated pixel-art hero silhouette makes transmogs, dyes, and handheld tools immediately rewarding.',
    reviewPrompt:
      'Should the Pack and Implants remain split side-by-side on wide monitors, or open as full-width tabs inside the right drawer?',
    sourceDocId: 'ui-ux-pip-guide',
    aspect: 'video',
  },
  {
    id: 'ui-kitchen-cooking-forge',
    code: 'UI-3',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Town Kitchen & Three-Voice Beat',
    title: 'Amber Flagon Cooking & Narration Grammar',
    location: 'The Amber Flagon (Instanced Tavern)',
    weatherPhase: 'Cozy tight POV · hearth warmth',
    imagePath: '/src/assets/images/ui_kitchen_cooking_forge_1798412737843.jpg',
    alt: 'Cozy tavern cooking UI inside The Amber Flagon displaying Glow-Cap Stew, Cooking Pot slot, Tin Blend refresh, Plain-to-Sovereign quality bar, Lock In circular rhythm ring beside instant Let It Cool button, slim italic Hero inner thought ribbon, and P.I.P. companion speech bubble',
    summary:
      'Showcases Town Kitchen vs. Wilds depth: Cooking Pot slot, Tin Blend refresh, flat 8 SM upkeep tag, Plain→Sovereign tier track, and side-by-side “Let It Cool” instant vs. “Lock In” simmer rhythm ring—plus the visual separation between Hero Inner Thoughts and P.I.P.’s playful bubble.',
    wardrobeNote:
      'Cook wears rolled-sleeve shirt and apron inside warm amber firefly-lit stone-and-timber framing.',
    reviewPrompt:
      'Notice how clean it feels keeping the right-half kitchen card slim so the tavern hearth and cast stay warmly visible.',
    sourceDocId: 'ui-ux-pip-guide',
    aspect: 'video',
  },
  {
    id: 'ui-migration-warning-console',
    code: 'UI-4',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Act III Moon · Migration Console',
    title: 'Seed Migration Lockdown & Safe Packing Pause',
    location: 'Crater-01 Orbital Server Outpost',
    weatherPhase: 'Act III ceramic-and-gold UI skin',
    imagePath: '/src/assets/images/ui_migration_warning_console_1798412737301.jpg',
    alt: 'Sleek matte-white ceramic and brushed-gold Act III Seed Migration console overlooking blue Earth with 00:47 countdown, green AUTO-SAVED badge, Safe Packing Pause toggle, three columns for Safe Automatic, Active Pack 18/24, and Data-Cubes, dimmed Wiped Base Preview, and Warmth Archived footer beside Launch Seed button',
    summary:
      'Illustrates the locked Era-shifting UI rule (same clean UX rhythm skinned in Act III matte-white ceramic & gold!) plus the pre-Migration Auto-Save badge, Safe Packing Pause toggle synced to Options, clear Safe Automatic checkmarks, Active Pack / Data-Cube split, and Warmth Archived footer.',
    wardrobeNote:
      'Calm, hopeful, high-clarity climax framing keeps high-stakes inventory packing thrilling without ever feeling unfair.',
    reviewPrompt:
      'Ready to design the Out-of-Game Title/Options Menu and Auto-Save checkpoint rules that feed into this screen next?',
    sourceDocId: 'ui-ux-pip-guide',
    aspect: 'video',
  },
  {
    id: 'ui-map-rumor-atlas',
    code: 'UI-5',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Atlas & Outer Wilds Rumor Map',
    title: '24 km Basin Atlas & Rumor Ledger',
    location: 'Act I Underworld (Cartography)',
    weatherPhase: 'Parchment & slate brass ledger',
    imagePath: '/src/assets/images/ui_map_rumor_atlas_1798413017116.jpg',
    alt: 'Split cartography UI mockup showing a stylized 24 km subterranean basin contour atlas on the left with Geode-Hearth, side towns, Way-Lantern Pylons, dungeon gates, and threat chevrons beside an Outer Wilds-style corkboard Rumor Ledger mind-map linking Sector 01, Tri-Circle Doors, 4-Note Melody, and Golden Spectacles with string and question mark pins',
    summary:
      'Dual-tab map concept uniting a fast-travel Way-Lantern Atlas (with Wax & Wane Green/Amber/Red threat chevrons & rival race flags) and an Outer Wilds-inspired Rumor Ledger corkboard linking Sector 01, Tri-Circle Doors, the 4-Note Melody, and Golden Spectacles clues. Small baked text duplicates are illustrative placeholder copy.',
    wardrobeNote:
      'Tabs cleanly split Atlas, Rumor Ledger, Codex, and custom P.I.P. Pins so exploration stays player-owned.',
    reviewPrompt:
      'Do you prefer seeing the Atlas and Rumor Ledger side-by-side on wide PC monitors like this, with stacked tabs on Steam Deck?',
    sourceDocId: 'ui-ux-pip-guide',
    aspect: 'video',
  },
  {
    id: 'ui-dungeon-gate-console',
    code: 'UI-6',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Diegetic Run-Setup Console',
    title: 'The Basalt Maw (G-A) Gate Console',
    location: 'G-A Crystal-Vein Mine Staging Deck',
    weatherPhase: 'Diffused chasm mist · brass winch & bell',
    imagePath: '/src/assets/images/ui_dungeon_gate_console_1798413019755.jpg',
    alt: '2.5D voxel dungeon gate scene showing The Basalt Maw iron trestle entrance, brass winch, signal bell, tiny hero and P.I.P. lantern beside a right-side rubbed-brass Run-Setup Console with Difficulty dial, Depth 2-5 slider, Weather Drift toggle, Era-Shift dial, shape-coded Loot Odds Preview, threat chevron, and Descend button',
    summary:
      'Pairs the monumental exterior staging plaza of G-A (The Basalt Maw) with a tactile 4-knob Run-Setup Console: Difficulty, Depth (2–5 floors), Weather Drift (Loop 2+), and Era-Shift (Past/Present/Future) — plus shape-coded Loot Odds Preview and Wax & Wane threat chevron.',
    wardrobeNote:
      'Final in-game hero wears Act I sleeveless breathable tunic rather than the mockup’s short capelet; console dial layout locks cleanly across G-A/G-B/G-C/G-D.',
    reviewPrompt:
      'Should each gate reskin this exact 4-knob console (winch-brass for G-A, carved stone rune-dial for G-B, titanium pressure gauge for G-C)?',
    sourceDocId: 'act1-bestiary-gates',
    aspect: 'video',
  },
  {
    id: 'ui-bestiary-creatures-unique',
    code: 'UI-7',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Field Codex · Tunic-Inspired',
    title: 'Wild Bestiary & Unique Dungeon Variants',
    location: 'P.I.P. Field Codex Journal',
    weatherPhase: 'Era-Shift tabs (Past / Present / Future)',
    imagePath: '/src/assets/images/ui_bestiary_creatures_unique_1798413020596.jpg',
    alt: 'Open brass-bound illustrated Field Codex showing Benign and Hostile wild creatures (Lantern-Moth, Geode-Beetle, Spore-Hound, Basalt Stalker, Shard-Mantis) with shape-coded weakness badges on the left page and dramatic Unique Dungeon Variant cards (Survey-Tagged, Damp-Swollen Spore-Hulk, Over-Indexed Leak-Wraith) with Era-Shift tabs and drop strips on the right',
    summary:
      'Brings Tunic-style illustrated discovery to Seed-Walker’s bestiary: left page splits Benign vs. Hostile wilds with colorblind-safe weakness shapes; right page highlights elite Unique Dungeon Variants (Survey-Tagged, Damp-Swollen, Over-Indexed) with Era-Shift tabs and drop strips. Small AI body text is placeholder copy.',
    wardrobeNote:
      'Tiny P.I.P. note stamp in the lower margin celebrates companion scans and unlocks extra lore lines as Mastery grows.',
    reviewPrompt:
      'Want discovered “Unique / Elite” dungeon variants to unlock miniature specimen sketches only after P.I.P. scans or you defeat one?',
    sourceDocId: 'act1-dialogue-bosses',
    aspect: 'video',
  },
  {
    id: 'ui-miniboss-boss-hud',
    code: 'UI-8',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Boss Combat & Chrono-Pause',
    title: 'Foreman Grate · Boss & Queue Ring HUD',
    location: 'G-A Crystal-Vein Chamber',
    weatherPhase: 'Chrono-Pause slow-mo + Spectacles glint',
    imagePath: '/src/assets/images/ui_miniboss_boss_hud_1798413022213.jpg',
    alt: 'Action RPG boss battle HUD mockup showing iron mine-cart centipede boss Foreman Grate telegraphing a bright red-amber arc on wet voxel stone while hero and P.I.P. dodge inside a Chrono-Pause clock ring, with top Boss Health bar, segmented stagger gauge, sword intent icon, 4 separated resource pools, Hearth-Spool reel, 3-slot Chrono-Pause Queue Ring, and faint Golden Spectacles glinting in cavern mist',
    summary:
      'Captures the 80% real-time / 20% optional Chrono-Pause rhythm in a Dungeon Boss duel against Foreman Grate: readable ground arc telegraph, Slay-the-Spire-style intent icon, segmented stagger bar, 3-slot Chrono-Pause Queue Ring (skills + P.I.P. Scan), and a subtle Loop 4+ Golden Spectacles glint overhead!',
    wardrobeNote:
      'Note how enemy red-amber telegraphs render sharply above friendly rim effects per the Buff & Aura VFX priority lock.',
    reviewPrompt:
      'Does this top-center bar + segmented stagger gauge + intent icon strike the right clarity for Mini-Bosses and Dungeon Bosses?',
    sourceDocId: 'combat-mastery',
    aspect: 'video',
  },
  {
    id: 'ui-worldboss-vehicle-hud',
    code: 'UI-9',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'World Boss & Vehicle Morph',
    title: 'Core-Wyrm · Drill-Tank Vehicle HUD',
    location: 'Bedrock Sanctum Caldera (Act I Finale)',
    weatherPhase: 'Full-transform 3D voxel Drill-Tank',
    imagePath: '/src/assets/images/ui_worldboss_vehicle_hud_1798413023289.jpg',
    alt: 'Wide 2.5D caldera boss raid showing the hero transformed into a chunky brass voxel Drill-Tank clashing with colossal molten Core-Wyrm over red ground telegraphs, framed by a sweeping top World Boss HP bar with 3 phase diamond markers and glowing Break-Bar, morphed bottom-left Hull/Coolant/Boost/Chrono gauges, and chamfered Vehicle Hotbar (Ramming Bore, Shock Slam, Repair Pulse, Exit Rig)',
    summary:
      'Showcases the “Be the Vehicle” hotbar morph during a World Boss raid: foot gauges cleanly become Hull Armor, Coolant/Fuel, Boost, and Chrono alongside a chamfered chassis hotbar (Ramming Bore, Shock Slam, Repair Pulse, Exit Rig) while Core-Wyrm’s 3-phase diamond markers and Break-Bar anchor the top edge.',
    wardrobeNote:
      'Same morphing chassis HUD scales directly across Hydro-Sub / Airship (Act II Leviathan-09) and Starfighter / Rocket Mech (Act III Echo-Vex).',
    reviewPrompt:
      'Like keeping World Boss nameplates distinctly larger with phase diamond pips compared to Mini-Boss / Dungeon Boss bars?',
    sourceDocId: 'ui-ux-pip-guide',
    aspect: 'video',
  },
  {
    id: 'ui-outofgame-options-autosave',
    code: 'UI-10',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Out-of-Game Menus & Auto-Save',
    title: 'Living Title Screen, Options & Save Safety',
    location: 'Geode-Hearth Title Diorama (Act I)',
    weatherPhase: 'Unseen-Sun peaceful parallax backdrop',
    imagePath: '/src/assets/images/ui_outofgame_options_autosave_1798413023991.jpg',
    alt: 'Out-of-Game Title and Options menu mockup over a peaceful sunlit voxel diorama of Geode-Hearth waterfalls and resting hero beside P.I.P., showing clean Seed-Walker logo and vertical menu (Continue, New Seed, Seed Archive, Options, Quit) on the left and a translucent Options & Save Safety drawer on the right with Safe Packing Mode, P.I.P. Guide Dwell slider, Reduced Rain/Flash, Buff VFX, Colorblind Shape Mode, and 3 emerald-checked Save Slot cards (Meta Profile, Seed #002 Auto-Saved, Pre-Migration Backup Locked)',
    summary:
      'Visualizes the newly specced Out-of-Game Menu & Auto-Save blueprint: a calm era-reactive diorama behind crisp minimal entry actions paired with an accessible Options & Save Safety drawer housing Safe Packing Mode, P.I.P. Dwell, VFX comfort sliders, and the locked Pre-Migration Backup slot. Duplicate row label is an illustrative AI mockup quirk.',
    wardrobeNote:
      'Title diorama subtly evolves across your saved Act (Geode-Hearth → New Babel → Crater-01) so returning feels like coming home.',
    reviewPrompt:
      'Ready to lock the Out-of-Game Menus & Auto-Save plan—or want tweaks to the 3 save slots / Options tabs?',
    sourceDocId: 'menus-options-autosave',
    aspect: 'video',
  },
  {
    id: 'ui-act2-new-babel-hud-map',
    code: 'UI-11',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Act II · Overworld Skin',
    title: 'New Babel HUD, Mint-Coil & Drone P.I.P.',
    location: 'Downtown New Babel Skywalk (Act II)',
    weatherPhase: 'Brushed steel · rain-glass cyan/amber',
    imagePath: '/src/assets/images/ui_act2_new_babel_hud_map_1798413103445.jpg',
    alt: 'Act II New Babel 2.5D HUD mockup showing rain-slick glass skyscrapers colliding with a floating medieval wizard tower, streetwear hero beside sleek cyan-and-gold drone P.I.P. projecting a holographic chevron ribbon toward a metro arch, scuffed steel Mint-Coil case, 4 separated pools, 1,240 CC Cred-Chips, Monsoon pill, and brushed-steel hotbar + quick-tabs',
    summary:
      'Demonstrates the pixel-locked skeleton reskinned seamlessly for Act II: brushed steel + frosted rain-glass, Cred-Chips (CC), scuffed Mint-Coil case, cyan holographic HUD-drone P.I.P. guide ribbon, and floating wizard tower against neon sunset drizzle.',
    wardrobeNote:
      'Hero shifts naturally into breathable Overworld streetwear (light utility vest, rolled sleeves, cropped pants, visor) while keeping core silhouette.',
    reviewPrompt:
      'Notice how identical muscle memory holds from Act I → Act II even as the material feel transforms completely.',
    sourceDocId: 'ui-cross-act-matrix',
    aspect: 'video',
  },
  {
    id: 'ui-act2-leviathan-worldboss',
    code: 'UI-12',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Act II · World Boss & Hydro-Sub',
    title: 'Leviathan-09 · Era-Shift & Hydro-Sub HUD',
    location: 'The Drowned Turnpike Trench (Act II)',
    weatherPhase: 'Bioluminescent sunset chop · rain',
    imagePath: '/src/assets/images/ui_act2_leviathan_worldboss_1798413105946.jpg',
    alt: 'Epic Act II World Boss battle showing chunky cyan voxel Hydro-Sub racing toward colossal serpent-battleship Leviathan-09 whose mythic scales peel open via Era-Shift to expose rusted lunar titanium ribs and glowing STRATO-CORE target, framed by electric-cyan World Boss bar with 3 phase diamonds and Break-Bar plus morphed Hydro-Sub gauges and hotbar',
    summary:
      'Visualizes Act II’s signature Era-Shift reveal: mythic Leviathan-09’s scales peel away to expose rusted lunar titanium ribbing and the pulsing STRATO-CORE target, while the player’s morphed Hydro-Sub HUD shifts smoothly into Hull, Coolant/O2, Boost, and Era-Shift Pulse controls.',
    wardrobeNote:
      'Shows how the same 3-phase World Boss bar + Break-Bar + chassis HUD rhythm repeats cleanly from Core-Wyrm → Leviathan-09.',
    reviewPrompt:
      'Love that glowing STRATO-CORE reticle popping right across the exposed titanium ribs—keep that weak-point callout for Phase 3!',
    sourceDocId: 'ui-cross-act-matrix',
    aspect: 'video',
  },
  {
    id: 'ui-act3-crater01-gate-hud',
    code: 'UI-13',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Act III · Ceramic & Gold Skin',
    title: 'Crater-01 HUD & G3-B Orbital Cap Console',
    location: 'Launch-Deck Zero (Act III · The Moon)',
    weatherPhase: 'Matte-white ceramic · Earthrise starlight',
    imagePath: '/src/assets/images/ui_act3_crater01_gate_hud_1798413107173.jpg',
    alt: 'Act III lunar UI mockup at Launch-Deck Zero beneath Earth in starlight showing white-and-gold hero beside twin-halo P.I.P. projecting a silver orbital vector ribbon toward a tri-circle airlock gate, reskinned matte-white ceramic G3-B Run-Setup Console reading SUB-LEVEL A CONNECTED with 4 knobs and Loot Odds Preview, Prism-Scrip 2,890 PS, and Pulse-Tin reel',
    summary:
      'Completes the three-act skin trilogy with Act III’s serene matte-white ceramic and brushed-gold hairlines: G3-B (ORBITAL CAP) links straight back to SUB-LEVEL A, Prism-Scrip (PS) replaces Cred-Chips, Pulse-Tin replaces Mint-Coil, and twin-halo P.I.P. projects a silver orbital vector.',
    wardrobeNote:
      'Final in-game build keeps the 4 resource pools as clean horizontal bars matching Acts I & II for zero layout drift.',
    reviewPrompt:
      'All three act skins (Brass → Steel/Neon → Ceramic/Gold) lock together harmoniously while preserving one exact UI skeleton!',
    sourceDocId: 'ui-cross-act-matrix',
    aspect: 'video',
  },
  {
    id: 'ui-unbound-white-atrium-duel',
    code: 'UI-14',
    category: 'ui',
    categoryLabel: 'UI Mockups',
    variation: 'Loop 6+ Unbound · Architect Duel',
    title: 'Calder Vail · Golden Spectacles Override',
    location: 'The White Atrium (Layer 0 · Unbound)',
    weatherPhase: 'Pearl-white & prismatic-gold wireframe',
    imagePath: '/src/assets/images/ui_unbound_white_atrium_duel_1798413106893.jpg',
    alt: 'Loop 6+ Unbound endgame duel inside The White Atrium showing floating tri-circle arches and shattered Era fragments behind calm hovering boss Calder Vail in tailored pearl vest and glowing Golden Spectacles, hero and twin-halo P.I.P. dashing inside a Chrono-Pause ring as huge glowing golden spectacles corner brackets snap inward and lock one Queue Ring slot with a tiny spectacles padlock',
    summary:
      'Crowns the UI evolution at Loop 6+ Unbound: shattered Past/Present/Future biome fragments frame Calder Vail’s tailored pearl-white duel while luminous Golden Spectacles corner brackets snap inward across the screen—and a tiny spectacles padlock visually shows him auditing/overriding a Chrono-Pause queue slot!',
    wardrobeNote:
      'Calder Vail’s sleek sleeveless vest & rolled sleeves honor the warm-weather lightweight silhouette rule even at endgame.',
    reviewPrompt:
      'Wait until players see that tiny Golden Spectacles padlock snap onto their own Chrono-Pause bar in Loop 4–6+!',
    sourceDocId: 'ui-cross-act-matrix',
    aspect: 'video',
  },
];
