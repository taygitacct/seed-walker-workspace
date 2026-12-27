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

/**
 * Canonical endless-play anti-Superman ceilings (Loop 1 -> Loop 1,000+).
 * Mirrors public/assets/aistudio/seed_walker_ui_micro_specs_and_endless_balance.md.
 */
export const ENDLESS_STAT_CAPS = {
  critChanceSoftCapPct: 55,
  critChanceHardCapPct: 75,
  cooldownReductionSoftCapPct: 30,
  cooldownReductionHardCapPct: 45,
  chronoRefundHardCapPct: 45,
  dodgeIFrameMaxMs: 320,
  parryWindowMaxMs: 300,
  parryWindowStoryWarmthMaxMs: 340,
  armorMitigationHardCapPct: 72,
  moveSpeedFootSoftCapPct: 35,
  moveSpeedFootHardCapPct: 55,
  attackSpeedSoftCapPct: 35,
  attackSpeedHardCapPct: 50,
  petUtilityHardCapPct: 30,
  culinaryPotencyHardCapPct: 110,
  externalBonusSoftCap: 0.65,
  externalBonusHardCapMult: 2.15,
} as const;

export function clampEndlessSecondaryStat(
  rawValue: number,
  softCap: number,
  hardCap: number
): number {
  if (rawValue <= softCap) return Math.max(0, Number(rawValue.toFixed(2)));
  const span = Math.max(0.001, hardCap - softCap);
  const compressed = softCap + span * Math.tanh((rawValue - softCap) / (span * 2.2));
  return Number(Math.min(hardCap, compressed).toFixed(2));
}

export function computeArmorMitigation(rawArmor: number, rawLoop: number): number {
  const armor = Math.max(0, rawArmor);
  const loop = Math.max(1, Math.floor(rawLoop));
  const loopBase = 1 + 0.52 * Math.log(1 + (loop - 1) * 0.9);
  const k = 80 * loopBase;
  const drPct = (armor / (armor + k)) * 100;
  return Number(Math.min(ENDLESS_STAT_CAPS.armorMitigationHardCapPct, drPct).toFixed(1));
}

/**
 * Compresses the combined additive external bonus pool (gear + gems + food + pet + polish)
 * so endless Loops stay rewarding without triggering a multiplicative Superman blowout.
 */
export function computeCappedExternalMultiplier(rawAdditiveBonus: number): number {
  const bonus = Math.max(0, rawAdditiveBonus);
  const soft = ENDLESS_STAT_CAPS.externalBonusSoftCap;
  if (bonus <= soft) return Number((1 + bonus).toFixed(3));
  const headroom = ENDLESS_STAT_CAPS.externalBonusHardCapMult - (1 + soft);
  const mult = 1 + soft + headroom * Math.tanh((bonus - soft) / 1.15);
  return Number(Math.min(ENDLESS_STAT_CAPS.externalBonusHardCapMult, mult).toFixed(3));
}

export type ThreatRankType = 'normal' | 'elite' | 'boss';

export function computeWaxWaneThreat(
  rawLoop: number,
  zoneTier: number,
  playerTierProgress: number,
  rankType: ThreatRankType = 'normal'
): number {
  const loop = Math.max(1, Math.floor(rawLoop));
  const loopBase = 1 + 0.52 * Math.log(1 + (loop - 1) * 0.9);
  // Negative when overgeared (Plateau payoff), positive in higher zones (Climb), 0 when matched
  const waveOffset = -0.26 * Math.tanh(1.5 * (playerTierProgress - zoneTier));

  if (rankType === 'elite') {
    return Number((loopBase + Math.max(-0.05, waveOffset * 0.75) + 0.18).toFixed(3));
  }
  if (rankType === 'boss') {
    return Number((loopBase + Math.max(0.02, waveOffset * 0.55) + 0.3).toFixed(3));
  }
  return Number(Math.min(99.0, Math.max(0.55, loopBase + waveOffset - 0.12)).toFixed(3));
}

