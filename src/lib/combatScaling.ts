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

export interface CombatFeelTarget {
  rank: ThreatRankType;
  label: string;
  baseHp: number;
  baseDamagePerHit: number;
  targetTtkMinSec: number;
  targetTtkMaxSec: number;
  hitsToKillPlayerApprox: string;
}

export const HERO_BASE_STATS = {
  baseHp: 160,
  baseDps: 26,
  baseMitigatedHitRatio: 1.0,
} as const;

export const COMBAT_FEEL_TARGETS: Record<ThreatRankType, CombatFeelTarget> = {
  normal: {
    rank: 'normal',
    label: 'Normal Mob',
    baseHp: 185,
    baseDamagePerHit: 14,
    targetTtkMinSec: 4,
    targetTtkMaxSec: 7,
    hitsToKillPlayerApprox: '11–12 unblocked hits',
  },
  elite: {
    rank: 'elite',
    label: 'Elite / Champion',
    baseHp: 520,
    baseDamagePerHit: 26,
    targetTtkMinSec: 14,
    targetTtkMaxSec: 22,
    hitsToKillPlayerApprox: '6–7 unblocked hits',
  },
  boss: {
    rank: 'boss',
    label: 'Dungeon / Gate Boss',
    baseHp: 2100,
    baseDamagePerHit: 38,
    targetTtkMinSec: 60,
    targetTtkMaxSec: 110,
    hitsToKillPlayerApprox: '4–5 unblocked hits',
  },
};

export interface EndlessBalanceAnchor {
  loop: number;
  expectedLevel: number;
  expectedExternalPool: number; // compressed multiplier (1.05..2.10)
  normalClimbTargetRatio: number; // two zone tiers ahead
  normalMatchedTargetRatio: number;
  normalPlateauTargetRatio: number; // two zone tiers behind
  bossClimbTargetRatio: number;
  bossPlateauTargetRatio: number;
  feelLabel: string;
}

/**
 * Canonical Loop 1 -> Loop 1,000 anchor table.
 * Enemy threat is DERIVED from ExpectedHeroPower / TargetRatio so the documented
 * table and formulas agree 100%. Grinding above expectedLevel or expectedExternalPool
 * intentionally lets a player overpower ("god-tier") a single level or zone.
 */
export const ENDLESS_BALANCE_ANCHORS: EndlessBalanceAnchor[] = [
  {
    loop: 1,
    expectedLevel: 4,
    expectedExternalPool: 1.15,
    normalClimbTargetRatio: 0.88,
    normalMatchedTargetRatio: 1.28,
    normalPlateauTargetRatio: 1.85,
    bossClimbTargetRatio: 0.90,
    bossPlateauTargetRatio: 1.18,
    feelLabel: 'Wonder & crisp payoffs',
  },
  {
    loop: 5,
    expectedLevel: 50,
    expectedExternalPool: 1.48,
    normalClimbTargetRatio: 0.86,
    normalMatchedTargetRatio: 1.32,
    normalPlateauTargetRatio: 1.98,
    bossClimbTargetRatio: 0.92,
    bossPlateauTargetRatio: 1.22,
    feelLabel: 'Earned veteran flow',
  },
  {
    loop: 10,
    expectedLevel: 100,
    expectedExternalPool: 1.65,
    normalClimbTargetRatio: 0.86,
    normalMatchedTargetRatio: 1.35,
    normalPlateauTargetRatio: 2.08,
    bossClimbTargetRatio: 0.94,
    bossPlateauTargetRatio: 1.25,
    feelLabel: 'Poised, tactical',
  },
  {
    loop: 25,
    expectedLevel: 300,
    expectedExternalPool: 1.82,
    normalClimbTargetRatio: 0.88,
    normalMatchedTargetRatio: 1.38,
    normalPlateauTargetRatio: 2.15,
    bossClimbTargetRatio: 0.95,
    bossPlateauTargetRatio: 1.25,
    feelLabel: 'Enduring climb',
  },
  {
    loop: 100,
    expectedLevel: 1200,
    expectedExternalPool: 1.98,
    normalClimbTargetRatio: 0.88,
    normalMatchedTargetRatio: 1.40,
    normalPlateauTargetRatio: 2.18,
    bossClimbTargetRatio: 0.95,
    bossPlateauTargetRatio: 1.26,
    feelLabel: 'Zero bloat',
  },
  {
    loop: 1000,
    expectedLevel: 8000,
    expectedExternalPool: 2.10,
    normalClimbTargetRatio: 0.86,
    normalMatchedTargetRatio: 1.40,
    normalPlateauTargetRatio: 2.20,
    bossClimbTargetRatio: 0.94,
    bossPlateauTargetRatio: 1.26,
    feelLabel: 'Still plays like Loop 5',
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function interpolateEndlessAnchor(rawLoop: number): EndlessBalanceAnchor {
  const loop = Math.max(1, rawLoop);
  if (loop <= ENDLESS_BALANCE_ANCHORS[0].loop) return ENDLESS_BALANCE_ANCHORS[0];
  const last = ENDLESS_BALANCE_ANCHORS[ENDLESS_BALANCE_ANCHORS.length - 1];
  if (loop >= last.loop) return last;

  for (let i = 0; i < ENDLESS_BALANCE_ANCHORS.length - 1; i++) {
    const a = ENDLESS_BALANCE_ANCHORS[i];
    const b = ENDLESS_BALANCE_ANCHORS[i + 1];
    if (loop >= a.loop && loop <= b.loop) {
      const t = (Math.log(loop) - Math.log(a.loop)) / (Math.log(b.loop) - Math.log(a.loop));
      return {
        loop,
        expectedLevel: Math.round(lerp(a.expectedLevel, b.expectedLevel, t)),
        expectedExternalPool: Number(lerp(a.expectedExternalPool, b.expectedExternalPool, t).toFixed(3)),
        normalClimbTargetRatio: Number(lerp(a.normalClimbTargetRatio, b.normalClimbTargetRatio, t).toFixed(3)),
        normalMatchedTargetRatio: Number(lerp(a.normalMatchedTargetRatio, b.normalMatchedTargetRatio, t).toFixed(3)),
        normalPlateauTargetRatio: Number(lerp(a.normalPlateauTargetRatio, b.normalPlateauTargetRatio, t).toFixed(3)),
        bossClimbTargetRatio: Number(lerp(a.bossClimbTargetRatio, b.bossClimbTargetRatio, t).toFixed(3)),
        bossPlateauTargetRatio: Number(lerp(a.bossPlateauTargetRatio, b.bossPlateauTargetRatio, t).toFixed(3)),
        feelLabel: t < 0.5 ? a.feelLabel : b.feelLabel,
      };
    }
  }
  return last;
}

export function computeExpectedHeroPower(rawLoop: number): number {
  const anchor = interpolateEndlessAnchor(rawLoop);
  const mastery = computeMasteryScaling(anchor.expectedLevel);
  return Number((mastery.rawMultiplier * anchor.expectedExternalPool).toFixed(3));
}

export function computeTargetRatio(
  rawLoop: number,
  zoneTier: number,
  playerTierProgress: number,
  rankType: ThreatRankType = 'normal'
): number {
  const anchor = interpolateEndlessAnchor(rawLoop);
  // +1 = two tiers ahead of zone (Plateau payoff), -1 = two tiers behind (Climb)
  const wave = Math.tanh(1.1 * (playerTierProgress - zoneTier));

  if (rankType === 'boss') {
    const mid = (anchor.bossClimbTargetRatio + anchor.bossPlateauTargetRatio) / 2;
    const halfSpan = (anchor.bossPlateauTargetRatio - anchor.bossClimbTargetRatio) / 2;
    return Number((mid + wave * halfSpan).toFixed(3));
  }
  if (rankType === 'elite') {
    const low = anchor.normalClimbTargetRatio + 0.04;
    const high = Math.min(1.48, anchor.normalPlateauTargetRatio * 0.72);
    const mid = (low + high) / 2;
    const halfSpan = (high - low) / 2;
    return Number((mid + wave * halfSpan).toFixed(3));
  }
  const mid = (anchor.normalClimbTargetRatio + anchor.normalPlateauTargetRatio) / 2;
  const halfSpan = (anchor.normalPlateauTargetRatio - anchor.normalClimbTargetRatio) / 2;
  return Number((mid + wave * halfSpan).toFixed(3));
}

/**
 * Derives enemy threat directly from ExpectedHeroPower(loop) / TargetRatio
 * so the documented Wax & Wane table matches formulas identically across Loops 1–1,000.
 * Actual hero power exceeding expected power genuinely creates "god-tier" grinder payoff.
 */
export function computeWaxWaneThreat(
  rawLoop: number,
  zoneTier: number,
  playerTierProgress: number,
  rankType: ThreatRankType = 'normal'
): number {
  const expectedHeroPower = computeExpectedHeroPower(rawLoop);
  const targetRatio = computeTargetRatio(rawLoop, zoneTier, playerTierProgress, rankType);
  return Number((expectedHeroPower / Math.max(0.25, targetRatio)).toFixed(3));
}

export interface FullHeroPowerSnapshot {
  loop: number;
  level: number;
  externalPoolMult: number;
  heroPower: number;
  enemyThreat: number;
  actualRatio: number;
  estimatedTtkSec: number;
  isGrinderOverpowered: boolean;
  feelLabel: 'Demanding' | 'Balanced' | 'Crisp Veteran' | 'God-Tier Grinder';
}

export function simulateFullHeroPower(
  level: number,
  rawLoop: number,
  externalPoolOverride?: number,
  zoneTier = 1,
  playerTierProgress = 1,
  rankType: ThreatRankType = 'normal'
): FullHeroPowerSnapshot {
  const anchor = interpolateEndlessAnchor(rawLoop);
  const mastery = computeMasteryScaling(level);
  const externalPoolMult = Number(
    (externalPoolOverride ?? anchor.expectedExternalPool).toFixed(3)
  );
  const heroPower = Number((mastery.rawMultiplier * externalPoolMult).toFixed(3));
  const enemyThreat = computeWaxWaneThreat(rawLoop, zoneTier, playerTierProgress, rankType);
  const actualRatio = Number((heroPower / enemyThreat).toFixed(2));
  const feelTarget = COMBAT_FEEL_TARGETS[rankType];
  const enemyHp = feelTarget.baseHp * enemyThreat;
  const heroDps = HERO_BASE_STATS.baseDps * heroPower;
  const estimatedTtkSec = Number((enemyHp / Math.max(1, heroDps)).toFixed(1));
  const isGrinderOverpowered = actualRatio >= (rankType === 'boss' ? 1.55 : 2.25);

  let feelLabel: FullHeroPowerSnapshot['feelLabel'] = 'Balanced';
  if (actualRatio < 0.9) feelLabel = 'Demanding';
  else if (isGrinderOverpowered) feelLabel = 'God-Tier Grinder';
  else if (actualRatio >= 1.35) feelLabel = 'Crisp Veteran';

  return {
    loop: anchor.loop,
    level: mastery.level,
    externalPoolMult,
    heroPower,
    enemyThreat,
    actualRatio,
    estimatedTtkSec,
    isGrinderOverpowered,
    feelLabel,
  };
}
