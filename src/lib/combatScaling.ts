export type GateDifficulty = 'standard' | 'veteran' | 'abyssal' | 'apex';

export interface MasteryScalingResult {
  level: number;
  rawBonusPct: number;
  rawMultiplier: number;
  linearSupermanBonusPct: number;
  chronoRefundPct: number;
  queueSlots: number;
  horizontalPerksUnlocked: number;
  prestigeTier: string;
}

export interface LoopEnemyScalingResult {
  loop: number;
  depth: number;
  difficulty: GateDifficulty;
  threatMultiplier: number;
  behaviorTier: string;
}

export interface CombatBalanceSnapshot {
  mastery: MasteryScalingResult;
  enemy: LoopEnemyScalingResult;
  effectiveRatio: number;
  feelLabel: 'Demanding' | 'Balanced' | 'Crisp Veteran' | 'Overgeared';
}

const DIFFICULTY_OFFSET: Record<GateDifficulty, number> = {
  standard: 0.0,
  veteran: 0.18,
  abyssal: 0.36,
  apex: 0.58,
};

/**
 * Computes unbounded, diminishing-returns Weapon Mastery scaling.
 * Raw power strictly increases at every level with no hard cap, preventing
 * linear "Superman effect" stat blowouts across dozens of Seed Loops.
 */
export function computeMasteryScaling(rawLevel: number): MasteryScalingResult {
  const level = Math.max(1, Math.floor(rawLevel));
  const rawBonusPct = Number((65 * Math.log(1 + level / 8)).toFixed(1));
  const rawMultiplier = Number((1 + rawBonusPct / 100).toFixed(3));
  const linearSupermanBonusPct = level * 12;

  const chronoRefundPct = Number(
    Math.min(45, 6 + 9.5 * Math.log(1 + level / 12)).toFixed(1)
  );
  const queueSlots = level >= 120 ? 4 : level >= 35 ? 3 : 2;
  const horizontalPerksUnlocked = Math.min(12, Math.floor(1 + Math.log2(level + 1)));

  let prestigeTier = 'Initiate';
  if (level >= 250) prestigeTier = 'Unbound Sovereign';
  else if (level >= 120) prestigeTier = 'Tri-Circle Adept';
  else if (level >= 50) prestigeTier = 'Seasoned Delver';
  else if (level >= 15) prestigeTier = 'Proven Specialist';

  return {
    level,
    rawBonusPct,
    rawMultiplier,
    linearSupermanBonusPct,
    chronoRefundPct,
    queueSlots,
    horizontalPerksUnlocked,
    prestigeTier,
  };
}

export function computeLoopEnemyScaling(
  rawLoop: number,
  rawDepth = 2,
  difficulty: GateDifficulty = 'standard'
): LoopEnemyScalingResult {
  const loop = Math.max(1, Math.floor(rawLoop));
  const depth = Math.max(1, Math.floor(rawDepth));
  const depthOffset = (depth - 1) * 0.08;
  const threatMultiplier = Number(
    (1 + 0.52 * Math.log(1 + (loop - 1) * 0.9) + depthOffset + DIFFICULTY_OFFSET[difficulty]).toFixed(3)
  );

  let behaviorTier = 'Loop 1 · Clear single telegraphs';
  if (loop >= 6) behaviorTier = 'Loop 6+ · Corrected Champions & pause counterplay';
  else if (loop >= 4) behaviorTier = 'Loop 4–5 · Architect interference & shield phases';
  else if (loop >= 3) behaviorTier = 'Loop 3 · Era-Shift resistances & feints';
  else if (loop >= 2) behaviorTier = 'Loop 2 · Displaced Weather buffs & faster recovery';

  return {
    loop,
    depth,
    difficulty,
    threatMultiplier,
    behaviorTier,
  };
}

export function simulateCombatBalance(
  level: number,
  loop: number,
  depth = 2,
  difficulty: GateDifficulty = 'standard'
): CombatBalanceSnapshot {
  const mastery = computeMasteryScaling(level);
  const enemy = computeLoopEnemyScaling(loop, depth, difficulty);
  const effectiveRatio = Number((mastery.rawMultiplier / enemy.threatMultiplier).toFixed(2));

  let feelLabel: CombatBalanceSnapshot['feelLabel'] = 'Balanced';
  if (effectiveRatio < 0.85) feelLabel = 'Demanding';
  else if (effectiveRatio <= 1.25) feelLabel = 'Balanced';
  else if (effectiveRatio <= 1.6) feelLabel = 'Crisp Veteran';
  else feelLabel = 'Overgeared';

  return { mastery, enemy, effectiveRatio, feelLabel };
}
