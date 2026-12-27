import type { MaterialRebirthEntry } from '../lib/housingPetLogic';

export const HOUSING_CONCEPT_IMAGES = {
  homestead: {
    src: '/src/assets/images/concept_housing_homestead_clean_1798387801214.jpg',
    alt: 'Cliffside stone-and-timber voxel homestead overlooking Geode-Hearth canyon with mushroom planters, trophy rack, Anchor Pylon, and Drill-Tank pad',
    caption: 'Act I Anchor Terrace — Cliffside Geode Homestead, Trophy Wall, Way-Lantern Anchor Pylon & Vehicle Display Deck',
  },
  menagerie: {
    src: '/src/assets/images/concept_pet_menagerie_voxel_1798387790611.jpg',
    alt: 'Subterranean voxel pet menagerie featuring glowing moss pens, Lantern-Moth, Geode-Beetle, Spore-Hound, Silt-Turtle, Weir-Striders, Pipe-Wisp, incubator egg shrine, and tack bench',
    caption: 'Act I Menagerie — All 6 Benign Species, Stone Incubator Shrine & Tack/Treat Bench',
  },
} as const;

export interface MenageriePetSpec {
  name: string;
  habitat: string;
  role: string;
  fieldUtility: string;
  homesteadDuty: string;
}

export const ACT1_MENAGERIE_PETS: MenageriePetSpec[] = [
  {
    name: 'Lantern-Moth',
    habitat: 'Hanging brass-lantern roost',
    role: 'Scout & Glow',
    fieldUtility: 'Gentle shoulder light boost; flutters toward cracked walls & Sun-Ore',
    homesteadDuty: 'Pollinates planter terraces (+crop growth) & warms lantern aura',
  },
  {
    name: 'Geode-Beetle',
    habitat: 'Crystal-lined stone pen',
    role: 'Pack-Mule / Mount',
    fieldUtility: '+2 to +4 material-only saddlebag overflow slots; rugged wilds trot',
    homesteadDuty: 'Condenses small Crystal Honey & Geode Shard geodes overnight',
  },
  {
    name: 'Spore-Hound',
    habitat: 'Glowing moss paddock',
    role: 'Forager / Fetch',
    fieldUtility: 'Sniffs out herb beds, Torn Recipe Slips & loose ground shards',
    homesteadDuty: 'Guards the terrace gate & greets visiting Soul-Thread NPCs',
  },
  {
    name: 'Weir-Strider',
    habitat: 'Shallow tiled wading basin',
    role: 'Alert / Angler Aid',
    fieldUtility: 'Chirps early warning for ambush lungers & boosts Weir-Fishing bites',
    homesteadDuty: 'Drops periodic Soft Plume & keeps shallow pests out of crops',
  },
  {
    name: 'Silt-Turtle',
    habitat: 'Damp mossy trough terrace',
    role: 'Hearth-Tender',
    fieldUtility: 'Mini shell-lantern offers mild rain shelter & calm rest buffer',
    homesteadDuty: 'Condenses Purified Cave Water & warms 1 partial Hearth-Spool tick',
  },
  {
    name: 'Pipe-Wisp',
    habitat: 'Copper pipe-loop perch',
    role: 'Tinker / Relic Sense',
    fieldUtility: 'Hums near Sector 01 leaks, pressure panels & Tri-Circle clues',
    homesteadDuty: 'Tidies scrap into Fine Brass dust & chimes softly with P.I.P.',
  },
];

export interface PetGearSlotSpec {
  slot: string;
  examples: string;
  purpose: string;
}

export const PET_GEAR_SLOTS: PetGearSlotSpec[] = [
  {
    slot: 'Collar / Harness',
    examples: 'Jeweled band, spore-fiber strap, brass clasp',
    purpose: 'Bond XP pace, carry poise & visible sprite trim',
  },
  {
    slot: 'Pack / Shell Mount',
    examples: 'Mini leather saddlebags, brass shell-lantern, satchel',
    purpose: 'Unlocks role flair (overflow material pouch or warm glow)',
  },
  {
    slot: 'Hat / Flair',
    examples: 'Woven sun hat, mushroom beret, tiny monocle, ribbon bow',
    purpose: 'Pure charm & triggers NPC banter inside Flagons & Homestead',
  },
  {
    slot: 'Toy / Comfort Charm',
    examples: 'Squeak-reed ball, brass rattle, Silk Filament hammock',
    purpose: 'Boosts Pet Mood for faster homestead yields & idle tricks',
  },
];

export const MATERIAL_REBIRTH_MATRIX: MaterialRebirthEntry[] = [
  {
    material: 'River Clay',
    source: 'Silt-Turtle, river weirs',
    sourceGroup: 'benign',
    oldValue: 'Near-zero junk',
    housingUse: 'Ceramic tiles, planter boxes, hearth bricks & kiln pottery',
    petUse: 'Water troughs & mud-nest liners for Incubator Shrine',
  },
  {
    material: 'Soft Cap-Fiber',
    source: 'Spore-Hound, cap thickets',
    sourceGroup: 'benign',
    oldValue: 'Surplus after starter cap',
    housingUse: 'Woven rugs, awning drapes, quilts & terrace hammocks',
    petUse: 'Paddock bedding, plush toys, mini hats & scarves',
  },
  {
    material: 'Silk Filament',
    source: 'Lantern-Moth, FC-2 Apiary',
    sourceGroup: 'benign',
    oldValue: 'Light wrap only',
    housingUse: 'Curtains, lamp shades, Dream Snapshot cords & pennants',
    petUse: 'Embroidered ribbons, hammock charms & collar lining',
  },
  {
    material: 'Moss Pelt',
    source: 'Silt-Turtle, damp shelves',
    sourceGroup: 'benign',
    oldValue: 'Outgrown past Loop 1',
    housingUse: 'Damp-proof stone runners, insulated walls & terrace turf',
    petUse: 'Lush menagerie pen carpets & sleep-mats',
  },
  {
    material: 'Soft Plume',
    source: 'Weir-Strider, river banks',
    sourceGroup: 'benign',
    oldValue: 'Fletching surplus',
    housingUse: 'Feather pillows, display fans & wind-chimes',
    petUse: 'Wand toys, crest hats & warm Incubator down nesting',
  },
  {
    material: 'Weir Roe',
    source: 'Weir-Strider, Glass-Weir',
    sourceGroup: 'benign',
    oldValue: 'Minor bait / snack',
    housingUse: 'Pond tank feed & decorative bottle jars',
    petUse: 'High-bond gourmet treats for Weir-Strider & Silt-Turtle',
  },
  {
    material: 'Fine Brass Scrap',
    source: 'Pipe-Wisp, salvage crates',
    sourceGroup: 'benign',
    oldValue: 'Tiny coin resale',
    housingUse: 'Hanging lantern frames, pipe sconces & clockwork trim',
    petUse: 'Shell-lantern housings, jingle bells & toy gears',
  },
  {
    material: 'Static Spark',
    source: 'Pipe-Wisp, Loop 2+ storms',
    sourceGroup: 'world',
    oldValue: 'Niche rune fuel',
    housingUse: 'Humming mood lamps & auto-dimming terrace switches',
    petUse: 'Incubator jolts for Static morph eggs & glowing toys',
  },
  {
    material: 'Geode Shards',
    source: 'Geode-Beetle, mining',
    sourceGroup: 'world',
    oldValue: 'Excess post-gem merge',
    housingUse: 'Mosaic wall inlays, floor pebbles & lamp crystal cores',
    petUse: 'Sparkling mineral-lick blocks & shiny Mood Treats',
  },
  {
    material: 'Rusted Rivets',
    source: 'Rail-Burrower, rail crates',
    sourceGroup: 'malevolent',
    oldValue: 'Scrap filler',
    housingUse: 'Railings, trestle shelves, trophy brackets & crates',
    petUse: 'Saddle clasps & heavy-duty Geode-Beetle harnesses',
  },
  {
    material: 'Charred Hide',
    source: 'Basalt Stalker, ambushes',
    sourceGroup: 'malevolent',
    oldValue: 'Outleveled leather',
    housingUse: 'Stitched barstools, tool rolls & reinforced chest trim',
    petUse: 'Pack-Mule saddlebags, collar straps & chew toys',
  },
  {
    material: 'Glass Chitin',
    source: 'Shard-Mantis, crystal ledges',
    sourceGroup: 'malevolent',
    oldValue: 'Mid-tier drop excess',
    housingUse: 'Prism window panes, vitrines & Vehicle Display Deck',
    petUse: 'Decorative visor charms & beetle shell trim',
  },
  {
    material: 'Thick Bark-Plate',
    source: 'Spore-Hulk, Cap-Rot Thicket',
    sourceGroup: 'malevolent',
    oldValue: 'Niche armor scrap',
    housingUse: 'Carved beams, rustic frames, posts & trellis arches',
    petUse: 'Menagerie pen fencing & scratching posts',
  },
  {
    material: 'Ancient Brass',
    source: 'Ruin-Sentinel, G-B/G-C',
    sourceGroup: 'malevolent',
    oldValue: 'Vendor surplus',
    housingUse: 'Heirloom pedestals, Anchor Pylon inlays & clock faces',
    petUse: 'Unique pet collars & engraved bell medallions',
  },
  {
    material: 'Volatile Spores',
    source: 'Spore-Hulk, Monsoon',
    sourceGroup: 'malevolent',
    oldValue: 'Risky cooking surplus',
    housingUse: 'Cursed luminescent wallpaper & moody fog-jars',
    petUse: 'Spore-Morph egg catalyst (glowing turquoise coats)',
  },
  {
    material: 'Coolant Vials',
    source: 'Leak-Wraith, Sub-Level B',
    sourceGroup: 'malevolent',
    oldValue: 'Rare niche drop',
    housingUse: 'Hidden-tech lamps & humming server planters',
    petUse: 'Glitch-Sheen hatchings & Pipe-Wisp upgrades',
  },
  {
    material: 'Junk Gear & Torn Slips',
    source: 'Procedural dungeons',
    sourceGroup: 'world',
    oldValue: 'Vendored for shards',
    housingUse: 'Dismantles into Frame Wood, Cloth Scraps & Ink Dust',
    petUse: 'Converts into pet bandanas, kennel rugs & clickers',
  },
];

export interface HomesteadCarryoverRow {
  element: string;
  persists: string;
  rule: string;
}

export const HOMESTEAD_CARRYOVER_ROWS: HomesteadCarryoverRow[] = [
  {
    element: 'Core Anchor Terrace (1 Main Room)',
    persists: 'Yes — Always (Loop 3+)',
    rule: 'Saved in meta_save.json around the Anchor Pylon so players never lose their home core.',
  },
  {
    element: 'Saved Blueprint Snapshots',
    persists: 'Yes — Knowledge',
    rule: 'Stamps room layouts cleanly so rebuilt wings snap back once materials are gathered.',
  },
  {
    element: 'Anchored Heirlooms (3 → 8 slots)',
    persists: 'Yes — Anchor Budget',
    rule: 'Lock prized Unique/Sovereign props onto the Anchor Pylon; grows with Kaelen & Loops.',
  },
  {
    element: 'Extra Wings & Overflow Crates',
    persists: 'No — Pack or Echo',
    rule: 'Preserves Act III 60s tension; un-anchored wings may respawn as Time-Echo Ruins.',
  },
  {
    element: 'Pet Roster & Bond XP',
    persists: 'Yes — Always',
    rule: 'Sub-linear utility cap keeps pets cozy and useful without replacing P.I.P. or combat skill.',
  },
];
