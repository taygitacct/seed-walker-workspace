export type PackItemKind = 'raw' | 'gear' | 'food' | 'relic' | 'cube';
export type CubeTier = 'mk1' | 'mk2' | 'mk3';

export interface PackItem {
  id: string;
  name: string;
  kind: PackItemKind;
  quantity: number;
  slots: number;
  cubeTier?: CubeTier;
  compressedCount?: number;
}

export const FIELD_BAG_BASE_SLOTS = 36;
export const FIELD_BAG_MAX_SLOTS = 48;
export const RAW_MATERIAL_STACK_CAP = 999;
export const CONSUMABLE_STACK_CAP = 99;
export const BASE_BACKPACK_SLOTS = 12; // Migration Pack carryover base
export const MAX_BACKPACK_SLOTS = 24;  // Migration Pack carryover max
export const MAX_SUBSPACE_STRAPS = 6;
export const SLOTS_PER_STRAP = 2;

export const CUBE_SPECS: Record<
  CubeTier,
  { name: string; act: string; capacity: number; rule: string }
> = {
  mk1: {
    name: 'Mk. I Brass Cube',
    act: 'Act I',
    capacity: 16,
    rule: 'Holds up to 16 stacks of raw materials only. Requires Bram’s anvil in Act I town to decompress.',
  },
  mk2: {
    name: 'Mk. II Alloy Cube',
    act: 'Act II',
    capacity: 12,
    rule: 'Holds up to 12 items of any type (materials, gear, or vehicle parts). Cannot nest another Data-Cube.',
  },
  mk3: {
    name: 'Mk. III Quantum Cube',
    act: 'Act III',
    capacity: 6,
    rule: 'Holds up to 6 end-game relics or cosmetics, or 1 full Blueprint Structure for a starter base.',
  },
};

export function calculateBackpackCapacity(subspaceStraps: number): number {
  const clamped = Math.max(0, Math.min(MAX_SUBSPACE_STRAPS, Math.floor(subspaceStraps)));
  return BASE_BACKPACK_SLOTS + clamped * SLOTS_PER_STRAP;
}

export function canStoreInCube(tier: CubeTier, itemKind: PackItemKind): boolean {
  if (itemKind === 'cube') return false;
  if (tier === 'mk1') return itemKind === 'raw';
  if (tier === 'mk2') return true;
  return itemKind === 'relic' || itemKind === 'gear';
}

export interface PackEvaluation {
  usedSlots: number;
  remainingSlots: number;
  isOverCapacity: boolean;
  totalCompressedItems: number;
}

export function evaluatePackState(items: PackItem[], capacity: number): PackEvaluation {
  const usedSlots = items.reduce((sum, item) => sum + Math.max(1, item.slots), 0);
  const totalCompressedItems = items.reduce(
    (sum, item) => sum + (item.compressedCount ?? 0),
    0
  );
  return {
    usedSlots,
    remainingSlots: capacity - usedSlots,
    isOverCapacity: usedSlots > capacity,
    totalCompressedItems,
  };
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const SAMPLE_PACK_CATALOG: Omit<PackItem, 'id'>[] = [
  { name: 'Sun-Ore (x99)', kind: 'raw', quantity: 99, slots: 1 },
  { name: 'Quantum Circuit (x24)', kind: 'raw', quantity: 24, slots: 1 },
  { name: 'Compressed Feast Cube (x6)', kind: 'food', quantity: 6, slots: 1 },
  { name: 'Starlight Ration (x12)', kind: 'food', quantity: 12, slots: 1 },
  { name: 'Temporal Wrench-Blade', kind: 'gear', quantity: 1, slots: 1 },
  { name: 'Flicker-Goggles', kind: 'gear', quantity: 1, slots: 1 },
  { name: 'Lunar Chrono-Core', kind: 'relic', quantity: 1, slots: 1 },
  { name: "The Architect's Key", kind: 'relic', quantity: 1, slots: 1 },
  { name: 'Quantum Relay Charm', kind: 'relic', quantity: 1, slots: 1 },
  {
    name: 'Mk. I Brass Cube (16 ore stacks)',
    kind: 'cube',
    quantity: 1,
    slots: 1,
    cubeTier: 'mk1',
    compressedCount: 16,
  },
  {
    name: 'Mk. II Alloy Cube (12 mixed)',
    kind: 'cube',
    quantity: 1,
    slots: 1,
    cubeTier: 'mk2',
    compressedCount: 12,
  },
  {
    name: 'Mk. III Quantum Cube (6 relics)',
    kind: 'cube',
    quantity: 1,
    slots: 1,
    cubeTier: 'mk3',
    compressedCount: 6,
  },
];
