import type { ActScope } from '../data/documents';

export type ItemRarity = 'normal' | 'magic' | 'cursed' | 'unique';

export interface LootAffix {
  id: string;
  type: 'prefix' | 'suffix';
  label: string;
  effect: string;
  era: Exclude<ActScope, 'all'> | 'any';
  cursed?: boolean;
}

export interface LootBaseItem {
  id: string;
  name: string;
  slot: string;
  era: Exclude<ActScope, 'all'>;
  baseStat: string;
  durability: number;
}

export interface RolledItem {
  id: string;
  displayName: string;
  baseName: string;
  slot: string;
  era: Exclude<ActScope, 'all'>;
  rarity: ItemRarity;
  baseStat: string;
  durability: number;
  maxDurability: number;
  prefix?: LootAffix;
  suffix?: LootAffix;
  uniqueEffect?: string;
  identified: boolean;
  floorLabel: string;
}

export const LOOT_PREFIXES: LootAffix[] = [
  { id: 'sun-kissed', type: 'prefix', label: 'Sun-Kissed', effect: '+20% Light Radius, +8% Amber Damage', era: 'act1' },
  { id: 'heavy', type: 'prefix', label: 'Heavy', effect: '+18% Base Damage, -5% Swing Speed', era: 'any' },
  { id: 'overclocked', type: 'prefix', label: 'Overclocked', effect: '-12% Era-Shift Cooldown, +10% Wear', era: 'act2' },
  { id: 'quantum', type: 'prefix', label: 'Quantum', effect: '+15% Armor Pen, +12% Glitch Resist', era: 'act3' },
  { id: 'cracked', type: 'prefix', label: 'Cracked', effect: '+30% Crit Damage, -15% Max Durability', era: 'any', cursed: true },
];

export const LOOT_SUFFIXES: LootAffix[] = [
  { id: 'delver', type: 'suffix', label: 'of the Delver', effect: '+12% Mining Speed, +10% Stamina Regen', era: 'act1' },
  { id: 'leech', type: 'suffix', label: 'of the Leech', effect: 'Restores 3% HP per defeated enemy', era: 'any' },
  { id: 'street', type: 'suffix', label: 'of the Street', effect: '+8% Move Speed, +12% Loot Luck', era: 'act2' },
  { id: 'anchor', type: 'suffix', label: 'of the Anchor', effect: '+20% Knockback & Static Resist', era: 'act3' },
  { id: 'static', type: 'suffix', label: 'of Static', effect: '+22% Attack Power, -2 Light Radius', era: 'any', cursed: true },
];

export const LOOT_BASES: LootBaseItem[] = [
  { id: 'geode-pick', name: 'Geode Pickaxe', slot: 'Main-Hand', era: 'act1', baseStat: '14–19 DMG', durability: 48 },
  { id: 'sun-visor', name: 'Brass Miner Visor', slot: 'Helmet', era: 'act1', baseStat: '+6 Armor', durability: 36 },
  { id: 'wrench-blade', name: 'Alloy Wrench-Blade', slot: 'Main-Hand', era: 'act2', baseStat: '24–33 DMG', durability: 60 },
  { id: 'neon-cloak', name: 'Rain-Weave Cloak', slot: 'Chest', era: 'act2', baseStat: '+14 Armor', durability: 50 },
  { id: 'pulse-lance', name: 'Lunar Pulse-Pick', slot: 'Main-Hand', era: 'act3', baseStat: '38–52 DMG', durability: 72 },
  { id: 'orbital-rig', name: 'Crater-Plate Rig', slot: 'Chest', era: 'act3', baseStat: '+24 Armor', durability: 80 },
];

export const UNIQUE_RELICS: Record<Exclude<ActScope, 'all'>, { name: string; baseName: string; slot: string; baseStat: string; durability: number; effect: string }> = {
  act1: {
    name: "Bram's Lost Crucible-Pick",
    baseName: 'Geode Pickaxe',
    slot: 'Main-Hand',
    baseStat: '22–28 DMG',
    durability: 90,
    effect: 'Breaks Sun-Ore veins in one swing; faintly glows near secret cracked walls.',
  },
  act2: {
    name: 'Dead-Channel Trenchcoat',
    baseName: 'Rain-Weave Cloak',
    slot: 'Chest',
    baseStat: '+19 Armor',
    durability: 75,
    effect: 'Grants a short echo-step after taking damage and reveals trapped crates.',
  },
  act3: {
    name: "Echo-Vex's Twin Fang",
    baseName: 'Lunar Pulse-Pick',
    slot: 'Main-Hand',
    baseStat: '44–58 DMG',
    durability: 64,
    effect: 'Strikes apply Glitch-Bleed; drains 2% max HP on every critical hit.',
  },
};

export function formatAffixTable(): LootAffix[] {
  return [...LOOT_PREFIXES, ...LOOT_SUFFIXES];
}

export function rollDungeonItem(
  era: Exclude<ActScope, 'all'>,
  rng: () => number = Math.random,
  floorDepth = 1
): RolledItem {
  const safeFloor = Math.max(1, Math.floor(floorDepth));
  const eraBases = LOOT_BASES.filter((b) => b.era === era);
  const base = eraBases[Math.floor(rng() * eraBases.length) % eraBases.length];

  const rarityRoll = rng();
  let rarity: ItemRarity = 'normal';
  if (rarityRoll > 0.9) rarity = 'unique';
  else if (rarityRoll > 0.72) rarity = 'cursed';
  else if (rarityRoll > 0.3) rarity = 'magic';

  const id = `drop-${era}-${safeFloor}-${Math.floor(rng() * 1e6)}`;
  const floorLabel = `Floor ${safeFloor}`;

  if (rarity === 'unique') {
    const relic = UNIQUE_RELICS[era];
    return {
      id,
      displayName: relic.name,
      baseName: relic.baseName,
      slot: relic.slot,
      era,
      rarity: 'unique',
      baseStat: relic.baseStat,
      durability: relic.durability,
      maxDurability: relic.durability,
      uniqueEffect: relic.effect,
      identified: false,
      floorLabel,
    };
  }

  if (rarity === 'normal') {
    return {
      id,
      displayName: base.name,
      baseName: base.name,
      slot: base.slot,
      era,
      rarity: 'normal',
      baseStat: base.baseStat,
      durability: base.durability,
      maxDurability: base.durability,
      identified: true,
      floorLabel,
    };
  }

  const eligiblePrefixes = LOOT_PREFIXES.filter(
    (a) => a.era === era || a.era === 'any'
  );
  const eligibleSuffixes = LOOT_SUFFIXES.filter(
    (a) => a.era === era || a.era === 'any'
  );

  let prefix: LootAffix | undefined;
  let suffix: LootAffix | undefined;

  if (rarity === 'cursed') {
    const cursedPrefixes = eligiblePrefixes.filter((a) => a.cursed);
    const cursedSuffixes = eligibleSuffixes.filter((a) => a.cursed);
    if (rng() > 0.5 && cursedPrefixes.length > 0) {
      prefix = cursedPrefixes[Math.floor(rng() * cursedPrefixes.length) % cursedPrefixes.length];
      suffix = eligibleSuffixes[Math.floor(rng() * eligibleSuffixes.length) % eligibleSuffixes.length];
    } else if (cursedSuffixes.length > 0) {
      prefix = eligiblePrefixes[Math.floor(rng() * eligiblePrefixes.length) % eligiblePrefixes.length];
      suffix = cursedSuffixes[Math.floor(rng() * cursedSuffixes.length) % cursedSuffixes.length];
    }
  } else {
    const cleanPrefixes = eligiblePrefixes.filter((a) => !a.cursed);
    const cleanSuffixes = eligibleSuffixes.filter((a) => !a.cursed);
    const mode = rng();
    if (mode < 0.33) {
      prefix = cleanPrefixes[Math.floor(rng() * cleanPrefixes.length) % cleanPrefixes.length];
    } else if (mode < 0.66) {
      suffix = cleanSuffixes[Math.floor(rng() * cleanSuffixes.length) % cleanSuffixes.length];
    } else {
      prefix = cleanPrefixes[Math.floor(rng() * cleanPrefixes.length) % cleanPrefixes.length];
      suffix = cleanSuffixes[Math.floor(rng() * cleanSuffixes.length) % cleanSuffixes.length];
    }
  }

  const parts = [prefix?.label, base.name, suffix?.label].filter(Boolean);
  const maxDurability =
    prefix?.id === 'cracked'
      ? Math.max(10, Math.round(base.durability * 0.85))
      : base.durability;

  return {
    id,
    displayName: parts.join(' '),
    baseName: base.name,
    slot: base.slot,
    era,
    rarity,
    baseStat: base.baseStat,
    durability: maxDurability,
    maxDurability,
    prefix,
    suffix,
    identified: false,
    floorLabel,
  };
}
