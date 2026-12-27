export type ReferencePillar =
  | 'aq3d'
  | 'terraria'
  | 'wow'
  | 'minecraft'
  | 'rpo'
  | 'freeguy';

export interface GapAuditRow {
  id: string;
  pillar: ReferencePillar;
  pillarLabel: string;
  alreadyHave: string;
  missingInAct1: string;
  recommendation: string;
  priority: 'High' | 'Medium-High' | 'Medium';
}

export type GearSlotGroup = 'armor' | 'weapon' | 'jewelry';

export interface GearSlotSpec {
  id: string;
  label: string;
  group: GearSlotGroup;
  visibleOnSprite: string;
  sockets: string;
  primaryIdentity: string;
  carryover: string;
}

export type RingPolarity = 'action' | 'guard';
export type RingStatKey = 'crit' | 'damage' | 'mining' | 'armor' | 'regen' | 'luck';

export interface SampleRing {
  id: string;
  name: string;
  polarity: RingPolarity;
  statKey: RingStatKey;
  statLabel: string;
  baseValue: number;
  setId?: string;
  unique?: boolean;
}

export type TrinketMode = 'passive' | 'active';

export interface SampleTrinket {
  id: string;
  name: string;
  mode: TrinketMode;
  effect: string;
  unique?: boolean;
}

export interface SampleCharm {
  id: string;
  name: string;
  ruleTwist: string;
}

export type SocketShape = 'diamond' | 'circle' | 'hex' | 'prism';

export interface SocketShapeSpec {
  id: SocketShape;
  label: string;
  shapeGlyph: string;
  colorClass: string;
  bestFor: string;
  examples: string;
}

export type BodyPartId =
  | 'brain'
  | 'eyes'
  | 'ears'
  | 'mouth'
  | 'lungs'
  | 'heart'
  | 'muscles'
  | 'arms'
  | 'legs'
  | 'hands'
  | 'feet';

export type ImplantTier = 'none' | 'grafted' | 'tuned' | 'sovereign';

export interface BodyPartSpec {
  id: BodyPartId;
  label: string;
  act1Theme: string;
  lever: string;
  effect: string;
  loadByTier: Record<Exclude<ImplantTier, 'none'>, number>;
  potencyLabel: Record<Exclude<ImplantTier, 'none'>, string>;
}

export const REFERENCE_TABS: { id: 'all' | ReferencePillar; label: string }[] = [
  { id: 'all', label: 'All 6' },
  { id: 'aq3d', label: 'AQ3D' },
  { id: 'terraria', label: 'Terraria' },
  { id: 'wow', label: 'WoW' },
  { id: 'minecraft', label: 'Minecraft' },
  { id: 'rpo', label: 'Ready Player One' },
  { id: 'freeguy', label: 'Free Guy' },
];

export const GAP_AUDIT_ROWS: GapAuditRow[] = [
  {
    id: 'gap-aq3d',
    pillar: 'aq3d',
    pillarLabel: 'AQ3D',
    alreadyHave: 'Visible layered cosmetics, Transmog collector (Lady Vespera), soft-lock combat, main town bridge.',
    missingInAct1: 'Dye vials, quick-outfit presets, emote wheel reacting with NPCs, titles, and a trophy rack.',
    recommendation: 'Add Dye Vials, Outfit Presets, expressive Emotes in The Amber Flagon, Achievement Titles & a Tavern Trophy Rack.',
    priority: 'High',
  },
  {
    id: 'gap-terraria',
    pillar: 'terraria',
    pillarLabel: 'Terraria',
    alreadyHave: 'Deep crafting trees, weapon families, mining, Drill-Tank payoff, boss gates.',
    missingInAct1: 'Grapple/mobility tools, Way-Lantern Pylons, NPC room happiness, fishing, and socket/reforge bench.',
    recommendation: 'Add Grapple-Line & Spore-Bounce Pads, Pylons linking side towns, Weir-Fishing at Glass-Weir & Bram’s Socket Bench.',
    priority: 'High',
  },
  {
    id: 'gap-wow',
    pillar: 'wow',
    pillarLabel: 'WoW',
    alreadyHave: 'Capital hub, instanced tavern/inn, 3 dungeon gates, 4-resource separation, soft-lock targeting.',
    missingInAct1: 'Reputation tracks, bounty/contract board, lost-loot recovery, and tamed pet/mount vanity.',
    recommendation: 'Add Flagon Contract Board, Settlement Standing, Lost-Loot Courier for missed Relics & Tamed Geode-Beetle mount.',
    priority: 'High',
  },
  {
    id: 'gap-minecraft',
    pillar: 'minecraft',
    pillarLabel: 'Minecraft',
    alreadyHave: 'Seeded 3D voxel terrain, Sun-Ore mining, Data-Cube storage, survival cooking.',
    missingInAct1: 'Basic circuit logic, farming/planter beds for rare spices, waystone maps, and cavern shift clocks.',
    recommendation: 'Add copper Sun-Circuit switches/plates, Spore-Cap & Cave-Wheat planters, P.I.P. Pin Beacons & diffused cloud ebb/flow.',
    priority: 'Medium-High',
  },
  {
    id: 'gap-rpo',
    pillar: 'rpo',
    pillarLabel: 'Ready Player One',
    alreadyHave: '3-key tri-circle mystery, era mashups, The Architect hidden hand, cinematic act climax.',
    missingInAct1: 'Riddle/cipher clue hunts, ghost race timers vs. Vex, playable tavern mini-game, and Easter-egg relics.',
    recommendation: 'Add 3 hidden Act I riddle etchings, Vex split-timer rival races, Relic Dice / Arcade cabinet & secret wall relics.',
    priority: 'Medium',
  },
  {
    id: 'gap-freeguy',
    pillar: 'freeguy',
    pillarLabel: 'Free Guy',
    alreadyHave: 'Soul-Thread déjà vu lines, P.I.P. personality, calm Baseline → Loop 2+ weather reveal.',
    missingInAct1: 'NPC daily shift routines, ambient outfit/implant praise, and off-script personal gift moments.',
    recommendation: 'Add Bram/Saffron shift schedules, bystander reactions to weird gear/implants & favorite-food off-script luck bonuses.',
    priority: 'High',
  },
];

export const EXPANDED_GEAR_SLOTS: GearSlotSpec[] = [
  { id: 'hat', label: 'Hat / Helmet', group: 'armor', visibleOnSprite: 'Yes (high silhouette)', sockets: '0–2', primaryIdentity: 'Armor, light radius & Eyes/Brain synergy', carryover: 'Free (equipped)' },
  { id: 'chest', label: 'Chest', group: 'armor', visibleOnSprite: 'Yes (core tunic/vest)', sockets: '0–3', primaryIdentity: 'Armor, HP pool & weather/spore resist', carryover: 'Free (equipped)' },
  { id: 'gloves', label: 'Gloves', group: 'armor', visibleOnSprite: 'Yes (cuff/hand trim)', sockets: '0–2', primaryIdentity: 'Swing/cast tempo & cooking Lock In assist', carryover: 'Free (equipped)' },
  { id: 'pants', label: 'Pants', group: 'armor', visibleOnSprite: 'Yes (cropped trousers)', sockets: '0–2', primaryIdentity: 'Armor, Stamina pool & dodge cost', carryover: 'Free (equipped)' },
  { id: 'boots', label: 'Boots', group: 'armor', visibleOnSprite: 'Yes (sandals/boots)', sockets: '0–1', primaryIdentity: 'Move speed, wet-stone traction & jump', carryover: 'Free (equipped)' },
  { id: 'back', label: 'Back', group: 'armor', visibleOnSprite: 'Yes (wrap/lantern pack)', sockets: '0–2', primaryIdentity: 'Carry utility & Chrono-Charge trickle', carryover: 'Free (equipped)' },
  { id: 'main', label: 'Main-Hand', group: 'weapon', visibleOnSprite: 'Yes (weapon rig)', sockets: '0–3', primaryIdentity: 'Active Weapon Family & unlimited Mastery XP', carryover: 'Free (equipped)' },
  { id: 'off', label: 'Off-Hand / Tool', group: 'weapon', visibleOnSprite: 'Yes (lantern/focus)', sockets: '0–2', primaryIdentity: 'Shields, Crystal Focus & Era-Shift gear', carryover: 'Free (equipped)' },
  { id: 'ring-l1', label: 'Left Ring 1', group: 'jewelry', visibleOnSprite: 'Subtle glint', sockets: '0–1', primaryIdentity: 'Action polarity: offense, crit, mining', carryover: 'Free (equipped)' },
  { id: 'ring-l2', label: 'Left Ring 2', group: 'jewelry', visibleOnSprite: 'Subtle glint', sockets: '0–1', primaryIdentity: 'Action polarity: pair for Left Set Bonus', carryover: 'Free (equipped)' },
  { id: 'ring-r1', label: 'Right Ring 1', group: 'jewelry', visibleOnSprite: 'Subtle glint', sockets: '0–1', primaryIdentity: 'Guard polarity: armor, regen, luck', carryover: 'Free (equipped)' },
  { id: 'ring-r2', label: 'Right Ring 2', group: 'jewelry', visibleOnSprite: 'Subtle glint', sockets: '0–1', primaryIdentity: 'Guard polarity: cross-pair with Left Ring', carryover: 'Free (equipped)' },
  { id: 'amulet', label: 'Amulet', group: 'jewelry', visibleOnSprite: 'Visible cord/pendant', sockets: '1–2', primaryIdentity: 'Anchor jewelry piece & Era-Shift modifier', carryover: 'Free (equipped)' },
  { id: 'trinket-1', label: 'Trinket 1', group: 'jewelry', visibleOnSprite: 'Tiny belt icon', sockets: '0–1', primaryIdentity: 'Passive stat trigger or 1 active effect', carryover: 'Free (equipped)' },
  { id: 'trinket-2', label: 'Trinket 2', group: 'jewelry', visibleOnSprite: 'Tiny belt icon', sockets: '0–1', primaryIdentity: '2nd active shares global 20s lockout', carryover: 'Free (equipped)' },
  { id: 'charm', label: 'Charm', group: 'jewelry', visibleOnSprite: 'P.I.P. / belt talisman', sockets: '0', primaryIdentity: 'Rule-bender only (luck, Architect veil, spices)', carryover: 'Free (equipped)' },
];

export const SAMPLE_RINGS: SampleRing[] = [
  { id: 'sun-signet', name: 'Sun-Crystal Signet', polarity: 'action', statKey: 'damage', statLabel: 'Amber Damage', baseValue: 10, setId: 'sun-band' },
  { id: 'delver-band', name: 'Delver’s Brass Band', polarity: 'action', statKey: 'mining', statLabel: 'Mining Force', baseValue: 12, setId: 'quarry-set' },
  { id: 'shard-loop', name: 'Shard-Edge Loop (Unique)', polarity: 'action', statKey: 'crit', statLabel: 'Crit Chance', baseValue: 8, unique: true },
  { id: 'weir-seal', name: 'Glass-Weir Seal', polarity: 'guard', statKey: 'regen', statLabel: 'Mana & Stamina Regen', baseValue: 10, setId: 'sun-band' },
  { id: 'silt-ring', name: 'Silt-Turtle Ward', polarity: 'guard', statKey: 'armor', statLabel: 'Armor Rating', baseValue: 14, setId: 'quarry-set' },
  { id: 'luck-knot', name: 'Saffron’s Luck Knot (Unique)', polarity: 'guard', statKey: 'luck', statLabel: 'Loot Luck', baseValue: 9, unique: true },
];

export const SAMPLE_TRINKETS: SampleTrinket[] = [
  { id: 't-bell', name: 'Basalt Signal Bell', mode: 'active', effect: 'Burst stagger + 12% Chrono refund (45s CD)', unique: true },
  { id: 't-bottle', name: 'Monsoon Catch-Bottle', mode: 'active', effect: 'Cleanses spore/static debuffs + mist HoT (40s CD)' },
  { id: 't-compass', name: 'Weir-Stone Pendulum', mode: 'passive', effect: '+8% Mana Regen while moving through water/rain' },
  { id: 't-cog', name: 'Trestle Gear-Charm', mode: 'passive', effect: '+10% heavy cleave poise & Drill-Tank armor' },
];

export const SAMPLE_CHARMS: SampleCharm[] = [
  { id: 'c-coin', name: 'Lucky Silt Coin', ruleTwist: '+6% Loot Luck & slightly higher cursed-chest spawns.' },
  { id: 'c-chalk', name: 'Chalk-Seal Ward', ruleTwist: 'Masks 3 points of Resonance Load from The Architect.' },
  { id: 'c-spice', name: 'Saffron’s Spice-Pin', ruleTwist: 'Adds +15% duration to Wilds “Let It Cool” rations.' },
  { id: 'c-echo', name: 'Echo-Ruins Needle', ruleTwist: 'Pings direction toward nearest Time-Echo Ruin on Loop 2+.' },
];

export const SOCKET_SHAPES: SocketShapeSpec[] = [
  { id: 'diamond', label: 'Facet (Diamond)', shapeGlyph: '◆', colorClass: 'text-amber-700', bestFor: 'Weapons & Left Rings', examples: 'Sun-Shard, Brass Tooth, Quantum Edge' },
  { id: 'circle', label: 'Cabochon (Circle)', shapeGlyph: '●', colorClass: 'text-cyan-700', bestFor: 'Armor & Right Rings', examples: 'Weir-Pearl, Spore-Dew, Coolant Drop' },
  { id: 'hex', label: 'Hex (Hexagon)', shapeGlyph: '⬢', colorClass: 'text-indigo-700', bestFor: 'Back, Amulet & Off-Hand', examples: 'Geode-Eye, Resonance Salt, Static Core' },
  { id: 'prism', label: 'Tri-Circle (Prism)', shapeGlyph: '◎', colorClass: 'text-slate-900', bestFor: 'Relic / Unique / Sovereign', examples: 'Accepts any gem shape at +20% potency' },
];

export const BODY_PART_SPECS: BodyPartSpec[] = [
  {
    id: 'brain',
    label: 'Brain',
    act1Theme: 'Amber Cortex Rune',
    lever: 'Chrono-Pause, Mastery XP & Recall',
    effect: 'Extends Chrono-Pause beat, trims mastery grind, adds queued ability slot.',
    loadByTier: { grafted: 2, tuned: 3, sovereign: 5 },
    potencyLabel: { grafted: '+0.4s pause · +4% XP', tuned: '+0.8s pause · +8% XP', sovereign: '+1.2s pause · +1 queue' },
  },
  {
    id: 'eyes',
    label: 'Eyes',
    act1Theme: 'Quartz Iris Lens',
    lever: 'Sight, Secret Walls & Weak Points',
    effect: 'Widens cavern light radius & highlights cracked dungeon walls + Action Aim weak points.',
    loadByTier: { grafted: 1, tuned: 2, sovereign: 4 },
    potencyLabel: { grafted: '+15% light radius', tuned: 'Shows cracked walls', sovereign: 'True-sight Era seams' },
  },
  {
    id: 'ears',
    label: 'Ears',
    act1Theme: 'Hollow-Reed Drum',
    lever: 'Audio Telegraphs & Threat Sense',
    effect: 'Amplifies Rail-Burrower tremors, hidden chest hums & Architect chime warnings.',
    loadByTier: { grafted: 1, tuned: 2, sovereign: 3 },
    potencyLabel: { grafted: 'Clear ambush cues', tuned: 'Range tremor radar', sovereign: 'Early chime alert' },
  },
  {
    id: 'mouth',
    label: 'Mouth',
    act1Theme: 'Spore-Mint Palate',
    lever: 'Meal Buffs, Draw Speed & Banter',
    effect: 'Extends cooked food duration, speeds Hearth-Spool Draw & unlocks extra NPC lines.',
    loadByTier: { grafted: 1, tuned: 2, sovereign: 3 },
    potencyLabel: { grafted: '+12% buff duration', tuned: '+20% Draw speed', sovereign: 'Free spice echoes' },
  },
  {
    id: 'lungs',
    label: 'Lungs',
    act1Theme: 'Weir-Gill Bellows',
    lever: 'Stamina Regen & Weather/Air',
    effect: 'Boosts Stamina recovery, resists Humid Drift/spores & stretches underwater breath.',
    loadByTier: { grafted: 1, tuned: 2, sovereign: 4 },
    potencyLabel: { grafted: '+10% stam regen', tuned: 'Spore haze resist', sovereign: 'Deep breath +45%' },
  },
  {
    id: 'heart',
    label: 'Heart',
    act1Theme: 'Sun-Crystal Valve',
    lever: 'HP Pool, Hearth-Spool & Recovery',
    effect: 'Raises base HP, buffs Hearth-Spool Draw bursts & adds 1×/dungeon low-HP pulse.',
    loadByTier: { grafted: 2, tuned: 3, sovereign: 5 },
    potencyLabel: { grafted: '+8% HP · +6% spool', tuned: '+14% HP · +12% spool', sovereign: '1× emergency pulse' },
  },
  {
    id: 'muscles',
    label: 'Muscles',
    act1Theme: 'Basalt Tendon Weave',
    lever: 'Poise, Stagger & Carry Power',
    effect: 'Resists Gale Squall knockback, boosts melee stagger & eases mining cleave weight.',
    loadByTier: { grafted: 1, tuned: 2, sovereign: 4 },
    potencyLabel: { grafted: '+10% stagger', tuned: 'Gale knockback -30%', sovereign: 'Unshaken poise' },
  },
  {
    id: 'arms',
    label: 'Arms',
    act1Theme: 'Iron-Coil Brace',
    lever: 'Swing/Cast Tempo & Guard',
    effect: 'Trims heavy weapon wind-up & stabilizes off-hand shield/focus block poise.',
    loadByTier: { grafted: 1, tuned: 2, sovereign: 4 },
    potencyLabel: { grafted: '+5% swing tempo', tuned: '+12% block poise', sovereign: '+10% cast & cleave' },
  },
  {
    id: 'legs',
    label: 'Legs',
    act1Theme: 'Spring-Vine Struts',
    lever: 'Jump, Sprint & Verticality',
    effect: 'Extends jump clearance & cuts canyon fall damage on terraced Act I ledges.',
    loadByTier: { grafted: 1, tuned: 2, sovereign: 4 },
    potencyLabel: { grafted: '+10% jump · -20% fall', tuned: '+8% sprint speed', sovereign: 'Double-step lift' },
  },
  {
    id: 'hands',
    label: 'Hands',
    act1Theme: 'Brass-Filigree Nerves',
    lever: 'Mining, Crafting & Cooking Lock In',
    effect: 'Faster Sun-Ore mining, wider cooking Lock In beat & bonus gem-merge crit odds.',
    loadByTier: { grafted: 1, tuned: 2, sovereign: 4 },
    potencyLabel: { grafted: '+10% mining · +12% cue', tuned: '+6% merge crit', sovereign: 'Master Lock In aid' },
  },
  {
    id: 'feet',
    label: 'Feet',
    act1Theme: 'Silt-Grip Soles',
    lever: 'Speed, Traction & Stealth',
    effect: 'Steady move speed, zero slip on monsoon wet stone & softer steps past sentinels.',
    loadByTier: { grafted: 1, tuned: 2, sovereign: 3 },
    potencyLabel: { grafted: '+6% move speed', tuned: 'Wet-stone grip', sovereign: 'Hushed approach' },
  },
];
