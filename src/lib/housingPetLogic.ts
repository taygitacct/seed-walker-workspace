export type MaterialSourceGroup = 'all' | 'benign' | 'malevolent' | 'world';

export interface MaterialRebirthEntry {
  material: string;
  source: string;
  sourceGroup: Exclude<MaterialSourceGroup, 'all'>;
  oldValue: string;
  housingUse: string;
  petUse: string;
}

/**
 * Unlocks after Loop 2 (starting Loop 3+), keeping Loops 1-2 brisk and readable.
 */
export function isHousingUnlockedForLoop(loopCount: number): boolean {
  return Math.max(1, Math.floor(loopCount)) >= 3;
}

/**
 * Anchor Pylon heirloom budget expands gently from 3 slots at Loop 3 up to 8 slots.
 */
export function computeAnchorBudget(loopCount: number, engineerRank = 0): number {
  const safeLoop = Math.max(1, Math.floor(loopCount));
  if (safeLoop < 3) return 0;
  const loopBonus = Math.floor((safeLoop - 3) / 3);
  return Math.min(8, 3 + loopBonus + Math.max(0, Math.floor(engineerRank)));
}

/**
 * Sub-linear Anti-Superman curve for Pet Bond utility bonuses across endless Loops.
 */
export function computePetBondBonus(bondLevel: number): {
  level: number;
  utilityBonusPct: number;
  moodYieldBonusPct: number;
  tierLabel: 'Curious' | 'Trusted' | 'Devoted' | 'Soul-Bound';
} {
  const level = Math.max(1, Math.floor(bondLevel));
  const utilityBonusPct = Math.min(30, Number((10 * Math.log(1 + level / 6)).toFixed(1)));
  const moodYieldBonusPct = Math.min(45, Number((14 * Math.log(1 + level / 7)).toFixed(1)));

  let tierLabel: 'Curious' | 'Trusted' | 'Devoted' | 'Soul-Bound' = 'Curious';
  if (level >= 40) tierLabel = 'Soul-Bound';
  else if (level >= 20) tierLabel = 'Devoted';
  else if (level >= 8) tierLabel = 'Trusted';

  return {
    level,
    utilityBonusPct,
    moodYieldBonusPct,
    tierLabel,
  };
}

export function filterMaterialsByGroup(
  entries: MaterialRebirthEntry[],
  group: MaterialSourceGroup
): MaterialRebirthEntry[] {
  if (group === 'all') return entries;
  return entries.filter((entry) => entry.sourceGroup === group);
}
