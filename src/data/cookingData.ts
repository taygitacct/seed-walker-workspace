import type { CookingPotSpec } from '../lib/cookingRng';

export interface ResourcePoolSpec {
  id: 'hp' | 'mana' | 'stamina' | 'chrono';
  name: string;
  role: string;
  recovery: string;
  balanceNote: string;
}

export const RESOURCE_POOLS: ResourcePoolSpec[] = [
  {
    id: 'hp',
    name: 'Health (HP)',
    role: 'Survivability & absorbing telegraphed hits',
    recovery: 'Hearth-Spool burst Draw (Winds & Tin Blends), meal HoTs, inns, Leech affixes',
    balanceNote: 'Decoupled from casting so mana regen never grants free immortality.',
  },
  {
    id: 'mana',
    name: 'Mana',
    role: 'Spells, Crystal Focus arts, healing charms & elemental skills',
    recovery: 'Herbal teas, mana tonics, inns, Mana-pool affixes',
    balanceNote: 'Lets caster builds invest deliberately without competing with dodge.',
  },
  {
    id: 'stamina',
    name: 'Stamina',
    role: 'Dodge-rolls, heavy melee cleaves, sprinting, mining rhythm',
    recovery: 'Steady natural regen, hearty stews, Humid Drift buff',
    balanceNote: 'Keeps spacing and melee cadence consistent across all gear combos.',
  },
  {
    id: 'chrono',
    name: 'Chrono-Charge',
    role: 'Chrono-Pause beats, Era-Shift pulses & P.I.P. commands',
    recovery: 'Perfect interrupts/dodges, weak-point hits, rare Chrono brews',
    balanceNote: 'Isolates time-manipulation balance for Loop 4+ Architect duels.',
  },
];

export const COOKING_POTS: CookingPotSpec[] = [
  {
    id: 'basic-skillet',
    name: 'Iron Camp Skillet',
    tierLabel: 'Starter · Town/Wilds',
    bonusScore: 0.0,
    carryNote: 'Easy to rebuy from Saffron on fresh Seeds',
    extraYieldChance: 0.0,
  },
  {
    id: 'vintage-brass',
    name: 'Vintage Brass Cauldron',
    tierLabel: 'Act I Rare · Pack to Keep',
    bonusScore: 0.22,
    carryNote: 'Worth packing in your Active Backpack or Mk. II Cube',
    extraYieldChance: 0.2,
  },
  {
    id: 'prism-infuser',
    name: 'Tri-Circle Prism Infuser',
    tierLabel: 'Unbound · Pack to Keep',
    bonusScore: 0.4,
    carryNote: 'Unlocks top Sovereign odds & multi-serving Lock In rolls',
    extraYieldChance: 0.35,
  },
];

export const SAMPLE_COOKABLE_RECIPES = [
  'Glow-Cap Stew',
  'Ember-Beet Skewers',
  'Geode-Honey Bun',
  'Neon-Ramen',
  'Overclock Espresso',
  'Starlight Ration',
  'Compressed Feast Cube',
] as const;

export interface CarryoverScalingRow {
  category: string;
  persists: string;
  scalingRule: string;
}

export const COOKING_CARRYOVER_ROWS: CarryoverScalingRow[] = [
  {
    category: 'Learned Recipes',
    persists: 'Yes — Permanent',
    scalingRule: 'Player knowledge stays forever in meta_save.json across all Loops.',
  },
  {
    category: 'Culinary Mastery XP / Level',
    persists: 'Yes — Unlimited',
    scalingRule: 'No hard cap; sub-linear growth boosts roll floors & ingredient save odds.',
  },
  {
    category: 'Raw Ingredients & Spices',
    persists: 'No — Pack to Keep',
    scalingRule: 'Refarm per Seed or carry inside Active Backpack / Data-Cubes.',
  },
  {
    category: 'Cooking Pots & Hearth Gear',
    persists: 'No — Pack to Keep',
    scalingRule: 'Saves vs. relics choice during the 60s Act III escape countdown.',
  },
  {
    category: 'Towns, NPCs & Vendor Stock',
    persists: 'Scales With You',
    scalingRule: 'Saffron/Safira/Curator stock higher RNG spices, pots & déjà vu lines per Loop.',
  },
];
