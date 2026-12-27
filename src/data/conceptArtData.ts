export type ConceptCategory = 'map' | 'streets' | 'wilds' | 'frontier' | 'creatures' | 'gates' | 'instance' | 'dungeon' | 'villain' | 'jackets';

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
  aspect?: 'video' | 'portrait';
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
    imagePath: '/src/assets/images/concept_act1_town_civic_plaza_1798378627010.jpg',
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
];
