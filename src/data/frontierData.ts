export type FrontierNodeKind = 'hub' | 'town' | 'camp' | 'hold' | 'gate';

export type AccentPackName =
  | 'Cyan Mushroom Pack'
  | 'Amethyst Geode Pack'
  | 'Golden Spire & Seafoam Pack'
  | 'Copper Steam-Grate Pack';

export interface SideTownSpec {
  id: string;
  name: string;
  subtitle: string;
  biome: string;
  residents: string[];
  layoutMorphs: { code: 'A' | 'B' | 'C'; name: string; desc: string }[];
  unlocks: string;
  baseAngleDeg: number;
  baseRadiusPct: number;
}

export interface FriendlyCampSpec {
  id: string;
  code: string;
  name: string;
  region: string;
  keeper: string;
  facilities: string;
  seedTwist: string;
  nearGate?: 'G-A' | 'G-B' | 'G-C';
  baseAngleDeg: number;
  baseRadiusPct: number;
}

export interface EnemyHoldSpec {
  id: string;
  code: string;
  name: string;
  ringLabel: string;
  nearGate?: 'G-A' | 'G-B' | 'G-C';
  garrison: string;
  architecture: string;
  loot: string;
  baseAngleDeg: number;
  baseRadiusPct: number;
}

export interface GateAnchorSpec {
  id: 'G-A' | 'G-B' | 'G-C';
  name: string;
  baseAngleDeg: number;
  baseRadiusPct: number;
}

export const ACCENT_PACKS: AccentPackName[] = [
  'Cyan Mushroom Pack',
  'Amethyst Geode Pack',
  'Golden Spire & Seafoam Pack',
  'Copper Steam-Grate Pack',
];

export const GATE_ANCHORS: GateAnchorSpec[] = [
  { id: 'G-A', name: 'The Basalt Maw (6–7 km)', baseAngleDeg: 325, baseRadiusPct: 79 },
  { id: 'G-B', name: 'The Sunken Weir Arch (6–7 km)', baseAngleDeg: 112, baseRadiusPct: 77 },
  { id: 'G-C', name: 'The Split-Bulkhead Descent (7–8 km)', baseAngleDeg: 222, baseRadiusPct: 86 },
];

export const SIDE_TOWNS: SideTownSpec[] = [
  {
    id: 'spore-mire',
    name: 'Spore-Mire',
    subtitle: 'Bioluminescent Hollow',
    biome: 'Giant cyan mushroom caps, damp pools & coolant root',
    residents: ['Myra Moss-Thumb (Botanist)', 'Bramble (stew apprentice)', 'Nessa Sporesight (dye mixer)'],
    layoutMorphs: [
      { code: 'A', name: 'Suspension Canopy', desc: 'Rope bridges slung high between giant mushroom caps.' },
      { code: 'B', name: 'Sinkhole Ring', desc: 'Spiral stone ledges descending into a glowing central pool.' },
      { code: 'C', name: 'Cascade Amphitheater', desc: 'Stacked fungal shelves flanking twin waterfalls.' },
    ],
    unlocks: 'Herbs, Dye Vials, planter boxes, Spore-Cap Stew & “Blinking Root” arc.',
    baseAngleDeg: 68,
    baseRadiusPct: 48,
  },
  {
    id: 'cinder-shelf',
    name: 'Cinder-Shelf',
    subtitle: 'Magma-Edge Quarry',
    biome: 'Volcanic basalt cliffs, steam vents, mine-cart trestles & flat titanium wall',
    residents: ['Kaelen Coal-Hand (Engineer)', 'Drog Iron-Knuckle (hauler)', 'Tamsin Spark (winch tinker)'],
    layoutMorphs: [
      { code: 'A', name: 'Split-Ravine Trestles', desc: 'Iron catwalks spanning glowing fissure cracks.' },
      { code: 'B', name: 'Vertical Mine-Tower', desc: 'Multi-floor wooden elevator stack inside a quarry chimney.' },
      { code: 'C', name: 'Basalt Ring Forge', desc: 'Circular cliff rim overlooking a molten core basin.' },
    ],
    unlocks: 'Heavy ores, Socket Bench satellite, Drill-Tank treads & Subspace Strap (+2 slots).',
    baseAngleDeg: 288,
    baseRadiusPct: 50,
  },
  {
    id: 'glass-weir',
    name: 'Glass-Weir',
    subtitle: 'Sunken Aqueduct',
    biome: 'Flooded teal reservoir, quartz pillars, wooden weir piers & submerged antenna',
    residents: ['Toby Reed (Ferryman)', 'OpalNet (elder angler)', 'Pip-Junior (tame Silt-Turtle)'],
    layoutMorphs: [
      { code: 'A', name: 'Twin Aqueduct Causeway', desc: 'Long parallel arched stone bridges over shallow weirs.' },
      { code: 'B', name: 'Flooded Atoll', desc: 'Circular timber stilt-ring around a submerged bell.' },
      { code: 'C', name: 'Tilted Step-Well', desc: 'Diagonal sunken masonry steps plunging into dark water.' },
    ],
    unlocks: 'Weir-Fishing, Hydro-Seal Charm, Data-Cube shards & “Sunken Bell” arc.',
    baseAngleDeg: 158,
    baseRadiusPct: 49,
  },
  {
    id: 'silt-cross',
    name: 'Silt-Cross',
    subtitle: 'Caravan Bridge-Hub (NEW)',
    biome: 'Multi-deck market town built directly onto chasm arches & wagon crossroads',
    residents: ['Maren Silt-Weaver (Caravan Master)', 'Jorik Bell (Contract runner)', 'Lady Vespera (roaming tent)'],
    layoutMorphs: [
      { code: 'A', name: 'Triple-Arch Deck', desc: 'Three stacked market bridges crossing a mist river chasm.' },
      { code: 'B', name: 'Rope-Market Web', desc: 'Hanging cloth awning stalls linking cliffside stone piers.' },
      { code: 'C', name: 'Flooded Step-Cross', desc: 'Shallow wading plaza intersecting four canyon roads.' },
    ],
    unlocks: 'Way-Lantern Pylon Hub, Flagon Contract Board outpost, Charm & Ring trader.',
    baseAngleDeg: 18,
    baseRadiusPct: 42,
  },
];

export const FRIENDLY_CAMPS: FriendlyCampSpec[] = [
  {
    id: 'fc-1',
    code: 'FC-1',
    name: 'Glow-Trail Waystation',
    region: 'Inner Road (3.8 km)',
    keeper: 'Hobb the Lantern-Bearer',
    facilities: 'Campfire (Let It Cool cap), Way-Lantern anchor & road hints',
    seedTwist: 'Covered rock alcove or wooden pergola deck.',
    baseAngleDeg: 45,
    baseRadiusPct: 24,
  },
  {
    id: 'fc-2',
    code: 'FC-2',
    name: 'Lantern-Moth Apiary',
    region: 'Godray Meadow (6.2 km)',
    keeper: 'Kiki Bright-Net',
    facilities: 'Lantern-Moth silk farm, Dye Vial trades & calm rest bench',
    seedTwist: 'Hives hang from stone arches or golden mineral spires.',
    baseAngleDeg: 130,
    baseRadiusPct: 30,
  },
  {
    id: 'fc-3',
    code: 'FC-3',
    name: 'Trestle Survey Post',
    region: 'Near G-A · Basalt Maw (14.2 km)',
    keeper: 'Foreman Rill',
    facilities: 'Field repair anvil, mining tips & G-A rally hearth',
    seedTwist: 'Adds rail crane or wind-break tarp under Loop 2+ gusts.',
    nearGate: 'G-A',
    baseAngleDeg: 344,
    baseRadiusPct: 62,
  },
  {
    id: 'fc-4',
    code: 'FC-4',
    name: 'Weir Angler’s Pier',
    region: 'Near G-B · Sunken Weir (14.8 km)',
    keeper: 'Old Sal',
    facilities: 'Weir fishing dock, bait bucket & boat shortcut to Glass-Weir',
    seedTwist: 'Rotates pier angle & lantern tint during Monsoon seeds.',
    nearGate: 'G-B',
    baseAngleDeg: 93,
    baseRadiusPct: 60,
  },
  {
    id: 'fc-5',
    code: 'FC-5',
    name: 'Moss-Planter Hollow',
    region: 'Spore-Mire ↔ Silt-Cross Trail',
    keeper: 'Linnea Root',
    facilities: 'Herb & spore planter beds, recipe slip rumors & water trough',
    seedTwist: 'Terraced stone beds or carved hollow log planters.',
    baseAngleDeg: 42,
    baseRadiusPct: 58,
  },
  {
    id: 'fc-6',
    code: 'FC-6',
    name: 'Steam-Vent Tinker Bivouac',
    region: 'High Cinder Ridge (11.5 km)',
    keeper: 'Gears & Pip-Tink',
    facilities: '3-to-1 gem merge kettle & minor Implant Tuning check',
    seedTwist: 'Vents golden steam on Loop 1, cyan leak-mist on Loop 2+.',
    baseAngleDeg: 256,
    baseRadiusPct: 54,
  },
  {
    id: 'fc-7',
    code: 'FC-7',
    name: 'Bulkhead Watch Post',
    region: 'Outer Rim near G-C · Vault (19.2 km)',
    keeper: 'Scribe Penn',
    facilities: 'Appraises Unidentified slips & sells Chalk-Seal rumor notes',
    seedTwist: 'Loop 2+: crisp white Architect chalk marks appear outside.',
    nearGate: 'G-C',
    baseAngleDeg: 202,
    baseRadiusPct: 68,
  },
];

export const ENEMY_HOLDS: EnemyHoldSpec[] = [
  {
    id: 'eh-1',
    code: 'EH-1',
    name: 'Outer Ambush Pocket',
    ringLabel: 'Mid-Wilds Road (7.6 km)',
    garrison: 'Basalt Stalkers + 1 Alpha',
    architecture: 'Low obsidian shelf, charred bone ring & ember cracks',
    loot: 'Raw Cave-Meat, Charred Hide, Heavy prefix weapons',
    baseAngleDeg: 272,
    baseRadiusPct: 33,
  },
  {
    id: 'eh-2',
    code: 'EH-2',
    name: 'Iron-Rail Gnawer Pit',
    ringLabel: 'G-A Ring · Basalt Maw',
    nearGate: 'G-A',
    garrison: 'Dense Rail-Burrowers + Stalkers',
    architecture: 'Collapsed iron tracks, gravel mounds & warning whistle',
    loot: 'Rusted Rivets, Iron Ore, Delver suffix tools & rings',
    baseAngleDeg: 311,
    baseRadiusPct: 72,
  },
  {
    id: 'eh-3',
    code: 'EH-3',
    name: 'Quarry Barricade Hold',
    ringLabel: 'G-A Gatehouse Approach',
    nearGate: 'G-A',
    garrison: 'Shard-Mantis + Rail-Burrower + Stalker Pack',
    architecture: 'Timber spike wall, ore-cart choke & crystal ledges',
    loot: 'Facet (Diamond) gems, high-tier mining chest & G-A shards',
    baseAngleDeg: 338,
    baseRadiusPct: 75,
  },
  {
    id: 'eh-4',
    code: 'EH-4',
    name: 'Cap-Rot Thicket',
    ringLabel: 'G-B Ring · Sunken Weir',
    nearGate: 'G-B',
    garrison: 'Spore-Hulks (x2) + mist hazards',
    architecture: 'Bloated fungal domes venting toxic teal haze',
    loot: 'Volatile Spores, Cabochon (Circle) gems & Cursed rolls',
    baseAngleDeg: 124,
    baseRadiusPct: 70,
  },
  {
    id: 'eh-5',
    code: 'EH-5',
    name: 'Moss-Guard Causeway',
    ringLabel: 'G-B Mid-Approach',
    nearGate: 'G-B',
    garrison: 'Ruin-Sentinels + Shard-Mantis',
    architecture: 'Cracked ancient bridge lined with amber-eyed halberdiers',
    loot: 'Ancient Brass, Chrono-Shards & Unidentified relics',
    baseAngleDeg: 102,
    baseRadiusPct: 74,
  },
  {
    id: 'eh-6',
    code: 'EH-6',
    name: 'Flooded Shrine Bastion',
    ringLabel: 'G-B Gatehouse Stronghold',
    nearGate: 'G-B',
    garrison: 'Elite Spore-Hulk + Ruin-Sentinel Warden',
    architecture: 'Half-submerged ring wall, glowing water altar & braziers',
    loot: 'Guaranteed Magic+ chest, Torn Recipe Slips & water charms',
    baseAngleDeg: 118,
    baseRadiusPct: 83,
  },
  {
    id: 'eh-7',
    code: 'EH-7',
    name: 'Coolant-Leak Perimeter',
    ringLabel: 'G-C Gatehouse Stronghold',
    nearGate: 'G-C',
    garrison: 'Leak-Wraiths + Ruin-Sentinels (spikes Loop 2+)',
    architecture: 'Cracked stone rubble welded with gushing cyan coolant pipes',
    loot: 'Coolant Vials, Hex (Hexagon) gems, Implant cores & Unique odds',
    baseAngleDeg: 229,
    baseRadiusPct: 80,
  },
];
