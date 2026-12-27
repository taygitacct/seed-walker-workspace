export interface BuffVisualTier {
  id: number;
  tierLabel: string;
  name: string;
  sources: string;
  worldVfx: string;
  hudRule: string;
  audioCue: string;
}

export interface StatFamilyVfx {
  id:
    | 'sustain'
    | 'mining_armor'
    | 'offense'
    | 'mobility'
    | 'utility'
    | 'chrono'
    | 'volatile'
    | 'countess';
  label: string;
  colorHex: string;
  secondaryHex: string;
  motion: string;
  iconShape: string;
  eraSwap: string;
  sampleBuff: string;
}

export interface BuffSystemMapping {
  source: string;
  defaultTier: string;
  anchor: string;
  signature: string;
}

export interface FoodVfxExample {
  meal: string;
  act: string;
  family: string;
  tier1: string;
  tier2: string;
  tier3: string;
  tier4: string;
}

export const BUFF_VISUAL_TIERS: BuffVisualTier[] = [
  {
    id: 0,
    tierLabel: 'Tier 0',
    name: 'UI Silent',
    sources: 'Flat gear stats, baseline rings, passive implants, learned recipes',
    worldVfx: 'None (keeps world spotless)',
    hudRule: 'Character sheet only',
    audioCue: 'None',
  },
  {
    id: 1,
    tierLabel: 'Tier 1',
    name: 'Icon Only',
    sources: 'Plain / Hearty food (Wilds rations), minor passive shrines, basic tool perks',
    worldVfx: 'None persistent (tiny 0.6 s eat puff only)',
    hudRule: 'Long-Term corner icon + shape + timer',
    audioCue: 'Soft ceramic pop / steam pff',
  },
  {
    id: 2,
    tierLabel: 'Tier 2',
    name: 'Rim & Micro-Mote',
    sources: 'Vintage town “Lock In” meals, residual Hearth-Spool Tin Blends, Ring Cross-Pairs',
    worldVfx: '1–2 px colored sprite rim + 2–4/s drifting micro-motes',
    hudRule: 'Long-Term track + silver/blue corner pip',
    audioCue: 'Warm hearth chime / coil-snap',
  },
  {
    id: 3,
    tierLabel: 'Tier 3',
    name: 'Foot Decal & Accent',
    sources: 'Relic meals, Compressed Feast Cube, Socket Resonances, Trinket actives, Era-Shift bubble',
    worldVfx: 'Low-opacity ground ring under boots (y = 0.02) — torso stays clear',
    hudRule: 'Long-Term (gold pip) or Dynamic bar (< 30 s)',
    audioCue: 'Resonant chord ring + floor ripple',
  },
  {
    id: 4,
    tierLabel: 'Tier 4',
    name: 'Full Body Aura',
    sources: 'Sovereign meals, Volatile/Cursed tradeoffs, >125% Architect Beacon, Unbound shrines',
    worldVfx: 'Soft vertical aura + 2–3 orbiting motes (dims to 35% in boss telegraphs)',
    hudRule: 'Pulsing tier border on active track',
    audioCue: 'Layered bell/synth bloom + edge tint',
  },
  {
    id: 5,
    tierLabel: 'Tier 5',
    name: 'Ascendant State',
    sources: 'Vehicle fusion, Omni-Shift, Loop 6+ Unbound Twin-Halo, Loop 10+ Countess',
    worldVfx: 'Full shader rim + rotating wireframe halo / crown rings + ground distortion',
    hudRule: 'Center-lower emblem (cannot be buried)',
    audioCue: 'Full harmonic stem / time-flinch pulse',
  },
];

export const STAT_FAMILY_LEXICON: StatFamilyVfx[] = [
  {
    id: 'sustain',
    label: 'HP / Sustain',
    colorHex: '#10b981',
    secondaryHex: '#fef3c7',
    motion: 'Gentle upward floating beads',
    iconShape: 'Rounded Circle',
    eraSwap: 'Spore-steam → mint vapor → bio-cell mist',
    sampleBuff: 'Hearth Vapor Blend',
  },
  {
    id: 'mining_armor',
    label: 'Mining / Armor',
    colorHex: '#d97706',
    secondaryHex: '#fde68a',
    motion: 'Slow orbiting crystal facets',
    iconShape: 'Diamond (Facet)',
    eraSwap: 'Hearth embers → arc sparks → laser gold',
    sampleBuff: 'Glow-Cap Stew',
  },
  {
    id: 'offense',
    label: 'Offense / Crit',
    colorHex: '#ea580c',
    secondaryHex: '#fed7aa',
    motion: 'Crisp diagonal sparks',
    iconShape: 'Notched Blade',
    eraSwap: 'Forged sparks → neon strobe → data shards',
    sampleBuff: 'Ember-Beet Skewers',
  },
  {
    id: 'mobility',
    label: 'Mobility / Zero-G',
    colorHex: '#0284c7',
    secondaryHex: '#bae6fd',
    motion: 'Horizontal slipstream streaks',
    iconShape: 'Double Chevron',
    eraSwap: 'River spray → jet mist → orbital frost',
    sampleBuff: 'Starlight Ration',
  },
  {
    id: 'utility',
    label: 'Mana / Loot',
    colorHex: '#7c3aed',
    secondaryHex: '#ddd6fe',
    motion: 'Lazy swirling dust motes',
    iconShape: 'Hexagon (Hex)',
    eraSwap: 'Lantern dust → byte pixels → holo-glints',
    sampleBuff: 'Neon-Ramen',
  },
  {
    id: 'chrono',
    label: 'Chrono / Unbound',
    colorHex: '#475569',
    secondaryHex: '#f59e0b',
    motion: 'Counter-rotating ticks / rings',
    iconShape: 'Tri-Circle Prism',
    eraSwap: 'Brass ticks → CRT scan → wireframe rings',
    sampleBuff: 'Compressed Feast Cube',
  },
  {
    id: 'volatile',
    label: 'Volatile / Cursed',
    colorHex: '#dc2626',
    secondaryHex: '#1e293b',
    motion: 'Jagged erratic crackle',
    iconShape: 'Cracked Hexagon',
    eraSwap: 'Dark flame → glitch tear → error-frost',
    sampleBuff: 'Spicy Tradeoff Meal',
  },
  {
    id: 'countess',
    label: 'Countess (L10+)',
    colorHex: '#9f1239',
    secondaryHex: '#d4af37',
    motion: 'Suspended obsidian time-dust',
    iconShape: 'Crowned Ring',
    eraSwap: 'Velvet-glass sheen (all eras)',
    sampleBuff: 'Obsidian Sovereign Echo',
  },
];

export const BUFF_SYSTEM_MAPPINGS: BuffSystemMapping[] = [
  {
    source: 'Hearth-Spool Draw (Act I–III)',
    defaultTier: 'Tier 2 (burst T3)',
    anchor: 'Belt reel → P.I.P. tether',
    signature: 'Instant vapor + gold filament burst matching Tin Blend (Quick Pulse, Salt Cleanse, Mint Spark).',
  },
  {
    source: 'Era-Shift Active Bubble',
    defaultTier: 'Tier 3',
    anchor: 'Foot decal + air grain',
    signature: 'Past gold-leaf dust · Present cyan CRT ring · Future pearl wireframe · Omni-Shift tri-circle.',
  },
  {
    source: '14+2 Gear & Ring Polarity',
    defaultTier: 'Tier 0 / Tier 2',
    anchor: 'Subtle knuckle / wrist glint',
    signature: 'Left-hand Strike sparks amber on swing; Right-hand Ward shimmers cyan on block.',
  },
  {
    source: 'Runic Socket Resonances',
    defaultTier: 'Tier 3',
    anchor: 'Weapon head / foot pulse',
    signature: 'Diamond + Hex Bell-Ringer fires an expanding brass ring on Chrono-refund interrupts.',
  },
  {
    source: '11-Part Body Implants',
    defaultTier: 'Tier 0 / Tier 2',
    anchor: 'Exact anatomical pixel dot',
    signature: 'Iris glint (Eyes), amber stud (Ears), filigree spark (Hands); Sovereign adds combat hairlines.',
  },
  {
    source: 'Resonance Load (>100%)',
    defaultTier: 'Tier 2 → Tier 4',
    anchor: 'Shoulders / head static',
    signature: '>125% Architect Beacon flickers cyan-gold static + subtle Golden Spectacles lens ping.',
  },
  {
    source: 'Weapon Mastery & Chrono-Pause',
    defaultTier: 'Tier 2 → Tier 4',
    anchor: 'Blade trail / screen frame',
    signature: 'Prestige trails at Lv. 50/100/300+; Chrono-Pause desaturates world with clock-tick ring.',
  },
  {
    source: 'Hostile Debuffs (Override)',
    defaultTier: 'Priority Override',
    anchor: 'Upper torso + alert track',
    signature: 'Poison, Static, Burn, Freeze & Ledger Audit always override friendly T2–T3 rims.',
  },
];

export const FOOD_VFX_EXAMPLES: FoodVfxExample[] = [
  {
    meal: 'Glow-Cap Stew',
    act: 'Act I',
    family: 'Mining & Stamina',
    tier1: 'Icon only + cyan puff',
    tier2: 'Cyan-amber rim + slow spores',
    tier3: 'Mossy-gold ring under boots',
    tier4: 'Luminous cyan-gold spore aura',
  },
  {
    meal: 'Ember-Beet Skewers',
    act: 'Act I',
    family: 'Melee & Damp-Chill',
    tier1: 'Icon only + pepper pop',
    tier2: 'Warm ember rim + rising ash',
    tier3: 'Cracked stone heat-ring decal',
    tier4: 'Swirling ember-steam aura',
  },
  {
    meal: 'Geode-Honey Bun',
    act: 'Act I',
    family: 'Vehicle Armor / Focus',
    tier1: 'Icon only + crumb glint',
    tier2: 'Honey-gold rim + crystal flecks',
    tier3: 'Amber hexagon under feet',
    tier4: 'Rotating honey-crystal shield motes',
  },
  {
    meal: 'Neon-Ramen',
    act: 'Act II',
    family: 'Swim & Loot Luck',
    tier1: 'Icon only + blue steam',
    tier2: 'Electric-blue rim + bubbles',
    tier3: 'Rippling harbor-wave decal',
    tier4: 'Glowing neon trail & spark arcs',
  },
  {
    meal: 'Sky-Burger Deluxe',
    act: 'Act II',
    family: 'Airship Boost & HP',
    tier1: 'Icon only + foil shine',
    tier2: 'Mint-gold rim + buoyant motes',
    tier3: 'Cloud-ring draft beneath boots',
    tier4: 'Golden slipstream aura',
  },
  {
    meal: 'Overclock Espresso',
    act: 'Act II',
    family: 'Era-Shift CD & Speed',
    tier1: 'Icon only + jitter ping',
    tier2: 'Cyan-copper rim + spark ticks',
    tier3: 'Twin trailing speed chevrons',
    tier4: 'Snappy glitch-afterimage trail',
  },
  {
    meal: 'Starlight Ration',
    act: 'Act III',
    family: 'Zero-G & Starfighter',
    tier1: 'Icon only + frost puff',
    tier2: 'Silver-cyan rim + star flecks',
    tier3: 'Brushed-gold orbit foot ring',
    tier4: 'Weightless prism-dust aura',
  },
  {
    meal: 'Void-Berry Tart',
    act: 'Act III',
    family: 'Crit & Glitch-Resist',
    tier1: 'Icon only + violet zap',
    tier2: 'Indigo rim + anti-static sparks',
    tier3: 'Tri-circle ward grounding ring',
    tier4: 'Obsidian-violet crit halo',
  },
  {
    meal: 'Compressed Feast Cube',
    act: 'Act III',
    family: 'All Minor Buffs',
    tier1: 'Always rolls Relic minimum',
    tier2: '—',
    tier3: 'Tri-color prismatic foot ring',
    tier4: 'Past/Present/Future micro-cubes',
  },
];
