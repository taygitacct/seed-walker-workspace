import type { ActScope } from './documents';

export interface ActLayerSummary {
  id: Exclude<ActScope, 'all'>;
  number: string;
  title: string;
  layerName: string;
  genre: string;
  hub: string;
  sideLocations: string[];
  vehicleForm: string;
  boss: string;
  elevatorMarker: string;
  accentClass: string;
  scriptDocId: string;
  expansionDocId: string;
  spriteDocId: string;
}

export const ACT_LAYERS: ActLayerSummary[] = [
  {
    id: 'act1',
    number: 'Act I',
    title: 'The Underworld',
    layerName: 'Foundation Layer',
    genre: 'Fantasy',
    hub: 'Geode-Hearth',
    sideLocations: ['Spore-Mire', 'Cinder-Shelf', 'Glass-Weir'],
    vehicleForm: 'Drill-Tank / Subterranean Rover',
    boss: 'Core-Wyrm',
    elevatorMarker: 'SECTOR 01 — SUB-LEVEL B',
    accentClass: 'text-amber-700',
    scriptDocId: 'act1-script',
    expansionDocId: 'act1-lineage',
    spriteDocId: 'act1-sprites',
  },
  {
    id: 'act2',
    number: 'Act II',
    title: 'The Overworld',
    layerName: 'Culture Layer',
    genre: 'Reality & Fiction',
    hub: 'New Babel',
    sideLocations: ['The Canopy-Roofs', 'The Under-Bridge', 'The Drowned Turnpike'],
    vehicleForm: 'Hydro-Sub → Airship / Jet',
    boss: 'Leviathan-09',
    elevatorMarker: 'SECTOR 01 — SUB-LEVEL A',
    accentClass: 'text-cyan-700',
    scriptDocId: 'act2-script',
    expansionDocId: 'act2-lineage',
    spriteDocId: 'act2-sprites',
  },
  {
    id: 'act3',
    number: 'Act III',
    title: 'The Moon',
    layerName: 'Hardware Layer',
    genre: 'Sci-Fi',
    hub: 'Crater-01 Outpost',
    sideLocations: ['The Hydro-Dome', 'Launch-Deck Zero', 'The Sea of Static'],
    vehicleForm: 'Starfighter / Rocket Mech',
    boss: 'Echo-Vex',
    elevatorMarker: 'SECTOR 01 — ORBITAL CAP',
    accentClass: 'text-indigo-700',
    scriptDocId: 'act3-script',
    expansionDocId: 'act3-lineage',
    spriteDocId: 'act3-sprites',
  },
];

export interface SoulThreadMember {
  id: string;
  archetype: string;
  role: string;
  group: 'main' | 'side';
  act1: { name: string; location: string; note: string };
  act2: { name: string; location: string; note: string };
  act3: { name: string; location: string; note: string };
  signatureTrait: string;
  dejaVuHook: string;
  relatedDocId: string;
}

export const SOUL_THREAD_CAST: SoulThreadMember[] = [
  {
    id: 'pip',
    archetype: 'AI Companion',
    role: 'Scanner & Guide',
    group: 'main',
    act1: {
      name: 'P.I.P. (Fairy-Lantern)',
      location: 'Hero shoulder',
      note: 'Disguised as a glowing clockwork fantasy familiar inside the Underworld.',
    },
    act2: {
      name: 'P.I.P. (HUD Drone)',
      location: 'Hero shoulder',
      note: 'Drops the disguise on breaching the surface, revealing a sleek retro-futuristic drone.',
    },
    act3: {
      name: 'P.I.P. (Architect Core)',
      location: 'Hero shoulder',
      note: 'Radiates a golden Architect halo and reveals it is a backup fragment of the Architect.',
    },
    signatureTrait: 'Retains full memory across Seeds and acts as scanner, crafting interface, and emotional anchor.',
    dejaVuHook: 'Loop 2: "Oh, great—new Seed, same dirt. At least you remembered to pack the good boots this time."',
    relatedDocId: 'loops-inventory',
  },
  {
    id: 'craftsman',
    archetype: 'The Craftsman',
    role: 'Gear & Upgrades',
    group: 'main',
    act1: {
      name: 'Bram the Geode-Smith',
      location: 'Geode-Hearth Forge',
      note: 'Stout subterranean smith unlocking the starter Gear & Upgrade Tree and decompressing Mk. I cubes.',
    },
    act2: {
      name: 'Bridget "Sparks" Vance',
      location: '"Sparks" Customs, New Babel',
      note: 'Street mechanic who unlocks the Overworld Upgrade Tree, Hydro-Core, and Era-Shift Workbench.',
    },
    act3: {
      name: 'UNIT-88 "B.R.A.M."',
      location: 'Crater-01 Maintenance Bay',
      note: 'Weathered utility mech wearing a flickering holographic apron; unlocks Apex upgrades and Space Form.',
    },
    signatureTrait: 'Complains about materials, secretly polishes your gear, and recognizes your weapon shape across eras.',
    dejaVuHook: 'Loop 2 Bram: "My hammer just hummed the second you walked in. Hand me that blade."',
    relatedDocId: 'act1-script',
  },
  {
    id: 'merchant',
    archetype: 'The Merchant',
    role: 'Food & Cosmetics',
    group: 'main',
    act1: {
      name: 'Saffron the Peddler',
      location: 'Geode-Hearth Tavern Cart',
      note: 'Serves Glow-Cap Stew and starter dyed cloaks from an oversized merchant pack.',
    },
    act2: {
      name: 'Safira Chen',
      location: 'Glow & Go Food Truck',
      note: 'Night-market chef serving Neon-Ramen and rare street-wear jackets and visors.',
    },
    act3: {
      name: 'The Curator',
      location: 'Zero-G Boutique',
      note: 'Iridescent hologram offering Starlight Rations and cosmic cloaks before migration.',
    },
    signatureTrait: 'Fast-talking supplier of stat-buffing meals and visible transmogs with sharp memory for your orders.',
    dejaVuHook: 'Loop 2 Saffron reacts directly if you walk into her tavern wearing saved future cosmetics.',
    relatedDocId: 'gear-food',
  },
  {
    id: 'chronicler',
    archetype: 'The Chronicler',
    role: 'Lore & Dungeons',
    group: 'main',
    act1: {
      name: 'Old Man Orin',
      location: 'Geode-Hearth Alcove',
      note: 'Blind cave-cartographer tracing glowing chalk maps beside the first tri-circle door.',
    },
    act2: {
      name: 'Professor O. Rinn',
      location: 'Conspiracy Den, New Babel',
      note: 'Tracks Leviathan-09 and pins red yarn linking all three side districts toward the Moon.',
    },
    act3: {
      name: 'Archivist Zero',
      location: 'Archivist Sanctum',
      note: 'Monumental translucent voxel head guarding the Seed Engine logs and final tri-circle door.',
    },
    signatureTrait: 'Tracks World Bosses, instances, and the tri-circle doors leading to the Loop 3+ Architect ending.',
    dejaVuHook: 'Loop 2 Orin: "Yours... they sound too confident for a fresh delver. You already know where the pitfalls are."',
    relatedDocId: 'act1-script',
  },
  {
    id: 'rival',
    archetype: 'The Rival',
    role: 'Stakes & Foil',
    group: 'main',
    act1: {
      name: 'Vex the Delver',
      location: 'Geode-Hearth / Mines',
      note: 'Cocky treasure hunter racing you to the Earth-Core with twin crystal daggers.',
    },
    act2: {
      name: 'Capt. Vex',
      location: 'New Babel Docks',
      note: 'Sky-pirate captain racing for Leviathan-09’s Strato-Core in a retro-futuristic skiff.',
    },
    act3: {
      name: 'Echo-Vex',
      location: 'Seed Engine Perimeter',
      note: 'Tragic, glitching echo who refused to reset three Seeds ago; final boss of Act III.',
    },
    signatureTrait: 'Cocky grin and twin blades evolving from comic foil into the emotional warning against hoarding.',
    dejaVuHook: 'Loop 3+ Echo-Vex: "You’re carrying more than gear this time. Don’t waste it. Break the roof."',
    relatedDocId: 'act3-script',
  },
  {
    id: 'botanist',
    archetype: 'The Botanist',
    role: 'Ingredients & Dyes',
    group: 'side',
    act1: {
      name: 'Myra Moss-Thumb',
      location: 'Spore-Mire',
      note: 'Excitable herbalist in a mushroom-cap hat; quest "The Blinking Root" exposes leaking coolant.',
    },
    act2: {
      name: 'Dr. Maya Moss',
      location: 'The Canopy-Roofs',
      note: 'Rooftop bio-engineer growing glowing crops; quest "Signal in the Canopy" finds the Moon relay.',
    },
    act3: {
      name: 'M.Y.R.A.-04',
      location: 'The Hydro-Dome',
      note: 'Hydroponics AI revealing the glowing mushrooms act as the server bunker’s living radiator system.',
    },
    signatureTrait: 'Always has a single bright green leaf or sprout sticking out of her hair or antenna.',
    dejaVuHook: 'Carrying the Spore-Mire sprout unlocks bonus reactions from Dr. Maya Moss and M.Y.R.A.-04.',
    relatedDocId: 'act1-lineage',
  },
  {
    id: 'engineer',
    archetype: 'The Engineer',
    role: 'Vehicles & Straps',
    group: 'side',
    act1: {
      name: 'Kaelen Coal-Hand',
      location: 'Cinder-Shelf',
      note: 'Grumpy quarry foreman; quest "The Flat Wall" uncovers SECTOR 01 — SUB-LEVEL B and Mk. I treads.',
    },
    act2: {
      name: 'Kade "Torque" Vance',
      location: 'The Under-Bridge',
      note: 'Bridget’s estranged cousin running a hover-boat chop shop at SECTOR 01 — SUB-LEVEL A.',
    },
    act3: {
      name: 'Commander K. Vance',
      location: 'Launch-Deck Zero',
      note: 'Lunar hangar chief tending SECTOR 01 — ORBITAL CAP and the Mk. III Quantum Cube blueprint.',
    },
    signatureTrait: 'Taps a heavy brass wrench twice before speaking and grants Subspace Strap backpack expansions.',
    dejaVuHook: 'Commander K. Vance recognizes both Kaelen’s hammer work and Kade’s wrench mark on your treads.',
    relatedDocId: 'act2-lineage',
  },
  {
    id: 'ferryman',
    archetype: 'The Ferryman',
    role: 'Water & Navigation',
    group: 'side',
    act1: {
      name: 'Toby Reed',
      location: 'Glass-Weir',
      note: 'Cave-fisher in a patched yellow raincoat; quest "The Sunken Bell" reveals a pinging harbor buoy.',
    },
    act2: {
      name: 'Captain Tobias',
      location: 'The Drowned Turnpike',
      note: 'Tugboat captain patrolling flooded highways; upgrades the Hydro-Seal for deep-sea diving.',
    },
    act3: {
      name: 'Nav-Bot T0-B1',
      location: 'The Sea of Static',
      note: 'Scratched yellow beacon drone humming the master 4-note clock signal across all three eras.',
    },
    signatureTrait: 'Constantly hums a soft 4-note melody ("Doo—do—dee—dum") while idle.',
    dejaVuHook: 'Resetting the final lunar buoy plays all three eras humming the 4-note melody in harmony.',
    relatedDocId: 'act3-lineage',
  },
  {
    id: 'collector',
    archetype: 'The Collector',
    role: 'Transmog & Style',
    group: 'side',
    act1: {
      name: 'Lady Vespera',
      location: 'Geode-Hearth Pop-Up Booth',
      note: 'Cape-wearing collector obsessed with Surface Myths; opens the Cosmetic Transmog Mirror.',
    },
    act2: {
      name: 'Vespera Lux',
      location: 'Lux Atelier, New Babel',
      note: 'Tech-CEO and auctioneer unlocking the Era-Shift Wardrobe and neon/cyber cosmetics.',
    },
    act3: {
      name: 'The Archon of Style',
      location: 'Crater-01 Orbital Gallery',
      note: 'Levitating hologram archiving your favorite outfit permanently before the 60-second reset.',
    },
    signatureTrait: 'Always inspects your equipped transmog silhouette and preserves your favorite look across Loops.',
    dejaVuHook: 'Carrying a saved outfit across eras triggers unique praise at every tier.',
    relatedDocId: 'act3-dialogue',
  },
];

export interface EraShiftGearItem {
  name: string;
  slot: string;
  act: string;
  effect: string;
  worldChange: string;
}

export const ERA_SHIFT_GEAR: EraShiftGearItem[] = [
  {
    name: 'Chrono-Lantern (Mk. I)',
    slot: 'Off-Hand / P.I.P. Mod',
    act: 'Act I',
    effect: 'Past Toggle (Fantasy)',
    worldChange: 'Turns modern ruined dungeons into pristine medieval keeps with Sun-Ore veins and ancient loot.',
  },
  {
    name: 'Flicker-Goggles',
    slot: 'Helmet / Visor',
    act: 'Act II',
    effect: 'Present Toggle (Reality-Fiction)',
    worldChange: 'Reveals hidden glitched subway doors, neon supply crates, and invisible World Boss weak points.',
  },
  {
    name: 'Temporal Wrench-Blade',
    slot: 'Main-Hand Weapon',
    act: 'Act II',
    effect: 'Micro-Rewind (Strike)',
    worldChange: 'Rewinds broken bridges, collapsed tunnels, or shattered shields back to intact for 8 seconds.',
  },
  {
    name: 'Flux-Cloak',
    slot: 'Chest / Cosmetic',
    act: 'Act II–III',
    effect: 'Phase-Step (Defensive)',
    worldChange: 'Brief dash half a second into the Future, passing cleanly through traps, lasers, and AoE rings.',
  },
  {
    name: 'Lunar Chrono-Core',
    slot: 'Off-Hand / Rig Core',
    act: 'Act III',
    effect: 'Future Toggle (Sci-Fi)',
    worldChange: 'Shifts any dungeon into its Future Server State with neon circuit blocks and Quantum-tier mats.',
  },
  {
    name: "The Architect's Key",
    slot: 'Quest / Key Item',
    act: 'Loop 3+',
    effect: 'Omni-Shift (True Ending)',
    worldChange: 'Aligns all three eras simultaneously at the tri-circle doors in Geode-Hearth, New Babel, and Crater-01.',
  },
];

export interface FoodRecipeItem {
  name: string;
  act: Exclude<ActScope, 'all'>;
  actLabel: string;
  vendor: string;
  ingredients: string;
  buff: string;
  duration: string;
  note: string;
}

export const FOOD_RECIPES: FoodRecipeItem[] = [
  {
    name: 'Glow-Cap Stew',
    act: 'act1',
    actLabel: 'Act I',
    vendor: 'Saffron the Peddler',
    ingredients: '2x Glow Mushroom, 1x Cave Water',
    buff: '+15% Mining Speed & +Stamina Regen',
    duration: '10 min',
    note: 'Warm, earthy starter dungeon fuel.',
  },
  {
    name: 'Ember-Beet Skewers',
    act: 'act1',
    actLabel: 'Act I',
    vendor: 'Saffron the Peddler',
    ingredients: '2x Ember-Beet, 1x Raw Cave-Meat',
    buff: '+10% Melee Damage & Damp-Chill Resistance',
    duration: '10 min',
    note: 'Spicy enough to melt frost off your visor in deep caverns.',
  },
  {
    name: 'Geode-Honey Bun',
    act: 'act1',
    actLabel: 'Act I',
    vendor: 'Saffron the Peddler',
    ingredients: '1x Crystal Honey, 2x Cave Wheat',
    buff: '+20% Vehicle Armor (Drill-Tank)',
    duration: '8 min',
    note: 'Dense and crunchy; reinforces focus underground.',
  },
  {
    name: 'Neon-Ramen',
    act: 'act2',
    actLabel: 'Act II',
    vendor: 'Safira Chen',
    ingredients: '1x Rift-Kelp, 2x Street Noodles, 1x Bio-Spice',
    buff: '+25% Swim Speed & +10% Loot Luck',
    duration: '12 min',
    note: 'Practically mandatory before tackling Leviathan-09.',
  },
  {
    name: 'Sky-Burger Deluxe',
    act: 'act2',
    actLabel: 'Act II',
    vendor: 'Safira Chen',
    ingredients: '2x Synth-Beef, 1x Cloud-Lettuce, 1x Cheese-Voxel',
    buff: '+20% Airship Boost & +Max HP',
    duration: '12 min',
    note: 'Wrapped in foil with a tiny pixelated flag.',
  },
  {
    name: 'Overclock Espresso',
    act: 'act2',
    actLabel: 'Act II',
    vendor: 'Safira Chen / Dr. Maya',
    ingredients: '2x Roasted Byte-Beans, 1x Pure Sugar',
    buff: '-15% Era-Shift Cooldown & +Run Speed',
    duration: '8 min',
    note: 'Makes P.I.P. talk noticeably faster if you share a sip.',
  },
  {
    name: 'Starlight Ration',
    act: 'act3',
    actLabel: 'Act III',
    vendor: 'The Curator',
    ingredients: '1x Lunar Dust-Fruit, 2x Purified Gel',
    buff: '+Zero-G Agility & +20% Starfighter Energy',
    duration: '15 min',
    note: 'Tastes like mint and static electricity.',
  },
  {
    name: 'Void-Berry Tart',
    act: 'act3',
    actLabel: 'Act III',
    vendor: 'The Curator / M.Y.R.A.-04',
    ingredients: '2x Crater-Berry, 1x Quantum Cream',
    buff: '+15% Crit Chance & Glitch-Static Resistance',
    duration: '15 min',
    note: 'Built for resisting Echo-Vex’s corrupted attacks.',
  },
  {
    name: 'Compressed Feast Cube',
    act: 'act3',
    actLabel: 'Act III',
    vendor: 'M.Y.R.A.-04',
    ingredients: '1x Glow-Cap Stew, 1x Neon-Ramen, 1x Starlight Ration',
    buff: 'All Minor Buffs Combined',
    duration: '20 min',
    note: 'Single-slot carryover favorite packing a meal from every era.',
  },
];

export interface DisplacedWeatherState {
  name: string;
  unlock: string;
  visual: string;
  effect: string;
}

export const DISPLACED_WEATHER_STATES: DisplacedWeatherState[] = [
  {
    name: 'Clear / Baseline',
    unlock: 'Loop 1 default',
    visual: 'Steady Sun-Crystal, neon, or starlight clarity with calm air.',
    effect: 'Standard visibility and baseline dungeon loot tables.',
  },
  {
    name: 'Humid Drift',
    unlock: 'Loop 2+',
    visual: 'Rising steam vapor, glistening wet basalt, warm mist beams.',
    effect: 'Damp-step audio cues and minor stamina regen in caverns.',
  },
  {
    name: 'Misplaced Monsoon',
    unlock: 'Loop 2+',
    visual: 'Diagonal warm downpour, puddle ripples, roaring rock-vent rain.',
    effect: 'Tighter sightlines; boosts water/storm affixes and rare spore/fish drops.',
  },
  {
    name: 'Gale Squall',
    unlock: 'Loop 2+',
    visual: 'Horizontal mist gusts, swaying lamps, splashing ceiling fissures.',
    effect: 'Stronger wind sway; reveals cracked ceiling shafts and glint secrets.',
  },
  {
    name: 'Static Tempest',
    unlock: 'Loop 4+',
    visual: 'Amber/cyan lightning flickers and crackling ozone static fog.',
    effect: 'Raises Cursed/Volatile & Unique relic drop rates; triggers Echo-Vex alerts.',
  },
];

export const CONTINUITY_NOTES = [
  {
    title: 'Cooking mechanic decision',
    detail: 'Open item from Gear & Food supplement: decide whether players cook instantly at campfires/stoves or complete a quick rhythmic timing bar for Gold-Star buff bonuses.',
    docId: 'gear-food',
  },
  {
    title: 'P.I.P. snacks & drone buffs',
    detail: 'Open item from Gear & Food supplement: explore feeding P.I.P. batteries or spicy snacks for temporary combat buffs.',
    docId: 'gear-food',
  },
  {
    title: 'Time-Echo Ruin respawn tuning',
    detail: 'Wiped storage bases have a small chance to spawn in future Seeds as glitched Time-Echo Ruin dungeons; spawn probability and loot bounds remain to be defined.',
    docId: 'loops-inventory',
  },
  {
    title: 'Procedural dungeon depth & affix weights',
    detail: 'Open item from Gear & Food supplement: decide floors per replayable dungeon entry (3–4 escalating floors vs. single dive), cursed-item drop rate, and P.I.P. identification cost.',
    docId: 'gear-food',
  },
  {
    title: 'Displaced Weather cycle tuning (Loop 2+)',
    detail: 'Open item from Loops & Inventory supplement: decide weather shift timing (real-time minutes vs. zone entry) and whether Era-Shift Gear can temporarily clear local storms.',
    docId: 'loops-inventory',
  },
];

export interface WildCreatureEntry {
  name: string;
  temperament: 'benign' | 'malevolent';
  habitat: string;
  visualCue: string;
  drops: string;
  roleOrBehavior: string;
}

export const ACT1_CREATURES: WildCreatureEntry[] = [
  {
    name: 'Lantern-Moth',
    temperament: 'benign',
    habitat: 'Godray shafts & lamps',
    visualCue: 'Golden-amber moth trailing soft light dust',
    drops: 'Glow Dust · Silk Filament',
    roleOrBehavior: 'Ambient light source; safe harvest for wraps & dyes.',
  },
  {
    name: 'Geode-Beetle',
    temperament: 'benign',
    habitat: 'Amethyst & amber outcrops',
    visualCue: 'Plump purple/amber crystal-backed scarab',
    drops: 'Crystal Honey · Geode Shards',
    roleOrBehavior: 'Docile; feeds Geode-Honey Bun recipe; flees if struck.',
  },
  {
    name: 'Spore-Hound',
    temperament: 'benign',
    habitat: 'Damp mushroom trails',
    visualCue: 'Small cyan-capped critter puffing soft spores',
    drops: 'Glow Mushroom Caps · Spore Dye',
    roleOrBehavior: 'Shy; fuels Glow-Cap Stew & harmless spore trails.',
  },
  {
    name: 'Weir-Strider',
    temperament: 'benign',
    habitat: 'Shallow stone weirs',
    visualCue: 'Long-legged pale wading crane',
    drops: 'Soft Plume · Weir Roe',
    roleOrBehavior: 'Alarm bird; chirps when predators enter proximity.',
  },
  {
    name: 'Silt-Turtle',
    temperament: 'benign',
    habitat: 'Flooded basin edges',
    visualCue: 'Broad moss-and-amethyst boulder tortoise',
    drops: 'Moss Pelt · Cave Water',
    roleOrBehavior: 'Slow neutral cruiser; stepping stone & water source.',
  },
  {
    name: 'Pipe-Wisp',
    temperament: 'benign',
    habitat: 'Leaking brass/titanium pipes',
    visualCue: 'Tiny cyan clockwork spirit',
    drops: 'Static Spark · Fine Brass Scrap',
    roleOrBehavior: 'Curious guide drifting toward cracked walls & caches.',
  },
  {
    name: 'Basalt Stalker',
    temperament: 'malevolent',
    habitat: 'Dark rock ledges',
    visualCue: 'Obsidian hound with glowing ember cracks',
    drops: 'Raw Cave-Meat · Charred Hide · Heavy blades',
    roleOrBehavior: 'Ambush lunger; feeds Ember-Beet Skewers & starter weapons.',
  },
  {
    name: 'Shard-Mantis',
    temperament: 'malevolent',
    habitat: 'Crystal ridge clusters',
    visualCue: 'Razor-armed amethyst mantis',
    drops: 'Crystal Fang · Glass Chitin · Magic daggers',
    roleOrBehavior: 'Shimmer telegraph before fast double-slash lunge.',
  },
  {
    name: 'Spore-Hulk',
    temperament: 'malevolent',
    habitat: 'Humid hollows & catacombs',
    visualCue: 'Bloated teal fungal brute venting mist',
    drops: 'Volatile Spores · Bark-Plate · Cursed drops',
    roleOrBehavior: 'Slow toxic AoE bruiser; stronger in Loop 2+ Monsoons.',
  },
  {
    name: 'Rail-Burrower',
    temperament: 'malevolent',
    habitat: 'Abandoned mine-cart rails',
    visualCue: 'Segmented rusted-iron armored grub',
    drops: 'Rusted Rivets · Iron Ore · Delver suffix gear',
    roleOrBehavior: 'Subterranean ambusher bursting out with gravel sparks.',
  },
  {
    name: 'Ruin-Sentinel',
    temperament: 'malevolent',
    habitat: 'Sunken arches & shrines',
    visualCue: 'Mossy stone halberdier with amber eye slit',
    drops: 'Ancient Brass · Chrono-Shards · Unidentified relics',
    roleOrBehavior: 'Disciplined sweeping guard; Sun-Kissed gear affinity.',
  },
  {
    name: 'Leak-Wraith',
    temperament: 'malevolent',
    habitat: 'Coolant leaks (Rare / Loop 2+)',
    visualCue: 'Flickering glitch-cyan silhouette',
    drops: 'Coolant Vials · Static-Cursed · Unique shards',
    roleOrBehavior: 'Phasing static stalker; spikes in Gale/Static weather.',
  },
];

export interface DungeonEntranceSpec {
  code: string;
  name: string;
  biome: string;
  consoleProp: string;
  unlock: string;
  options: string;
  featuredLoot: string;
}

export const DUNGEON_ENTRANCES: DungeonEntranceSpec[] = [
  {
    code: 'G-A',
    name: 'The Basalt Maw',
    biome: 'Crystal-Vein Mine (Quarry Gorge)',
    consoleProp: 'Brass winch & hanging signal bell',
    unlock: 'Initial (Loop 1+)',
    options: 'Difficulty · Depth · Drift Weather · Era-Shift',
    featuredLoot: 'Iron/Sun-Ore, Delver suffix tools, Cursed mining weapons',
  },
  {
    code: 'G-B',
    name: 'The Sunken Weir Arch',
    biome: 'Fungal Catacombs (Flooded Basin)',
    consoleProp: 'Circular carved stone rune-dial plinth',
    unlock: 'Initial (Loop 1+)',
    options: 'Difficulty · Depth · Drift Weather · Era-Shift',
    featuredLoot: 'Spore/Water affixes, Bark-Plate, glowing shrine relics',
  },
  {
    code: 'G-C',
    name: 'The Split-Bulkhead Descent',
    biome: 'Lower Vault / Sub-Level B (Deep Rift)',
    consoleProp: 'Brass-and-glass pressure terminal',
    unlock: 'Initial (Loop 1+)',
    options: 'Difficulty · Depth · Drift Weather · Era-Shift',
    featuredLoot: 'Coolant mats, Static-Touched Cursed, high Unique relic odds',
  },
];

export interface ArchitectStage {
  loop: string;
  presence: string;
  clues: string;
  playerShift: string;
}

export const ARCHITECT_REVEAL_STAGES: ArchitectStage[] = [
  {
    loop: 'Loop 1',
    presence: 'Invisible Hand',
    clues: 'White-marble chalk marks, tri-circle seals on chests, crisp straight wall cuts, subtle pause chime.',
    playerShift: 'Something orderly touched this world first.',
  },
  {
    loop: 'Loop 2',
    presence: 'Footnotes & Weather Drift',
    clues: 'Displaced Weather leaks begin; polite margin notes in hubs; White-Framed Dungeon Chests grade your speed.',
    playerShift: 'Someone is quietly tuning my runs.',
  },
  {
    loop: 'Loop 3',
    presence: 'Silhouette & Voice',
    clues: 'Calm white-and-gold silhouette behind frosted glass at tri-circle doors; one voice line overrides run consoles.',
    playerShift: 'Someone owns the doors—not Echo-Vex.',
  },
  {
    loop: 'Loop 4–5',
    presence: 'Direct Interference',
    clues: 'Wandering observer in back booths & boss rims; locks exits, flips Static Tempest, spawns Corrected Champions.',
    playerShift: 'He wants to freeze us inside a loop.',
  },
  {
    loop: 'Loop 6+',
    presence: 'Face-to-Face & Break',
    clues: 'Full confrontation inside The White Atrium (Layer 0) exposing the outside world, P.I.P., and NPC fragments.',
    playerShift: 'Seal breaks — Unbound Tier opens.',
  },
  {
    loop: 'Loop 10+',
    presence: 'Post-Credits · The Countess',
    clues: 'Completing The White Atrium on the 10th+ playthrough extends the …E4 echo into a vaulted obsidian hall where Calder Vail’s Layer 0 hangs tethered inside a glass sphere.',
    playerShift: 'Time shudders — “The Countess has woken.”',
  },
];

export interface UnboundUnlockRow {
  pillar: string;
  highlights: string;
}

export const UNBOUND_UNLOCKS: UnboundUnlockRow[] = [
  {
    pillar: 'New Regions',
    highlights: 'The White Atrium (Layer 0), Outer Rim Ruptures (Broken Sky), Unbound multi-era Side-Seeds.',
  },
  {
    pillar: 'New Dungeons',
    highlights: 'Architect Trials — multi-era spliced floors, Corrected Champions, Boss-Rush, player-crafted Trial Keys.',
  },
  {
    pillar: 'Sovereign Loot',
    highlights: 'Prismatic-Gold tier above Unique: Null-Edge Greatsword, Architect’s Monocle, Unbound Chrono-Mantle, Mk. IV Prism-Cube.',
  },
  {
    pillar: 'Loom-Weave Crafting',
    highlights: 'Rewrite Cursed downsides into upsides; fuse Past + Present + Future gear into dual-era Sovereign pieces.',
  },
  {
    pillar: 'Sprites & VFX',
    highlights: 'Tailored white-and-gold vest set, rotating tri-circle back halos, wireframe blades, twin-halo P.I.P., dash afterimages.',
  },
];


