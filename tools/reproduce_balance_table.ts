/**
 * Step 0.2 — Reproduces the endless-balance table from src/lib/combatScaling.ts
 * and compares current anchors against BUILD_PROGRESS.md target ratios:
 *   climb = 0.85 | matched = 1.2 | overpowered = 1.8 | boss = 1.05
 *
 * Run with: npx tsx tools/reproduce_balance_table.ts
 */
import {
  ENDLESS_BALANCE_ANCHORS,
  computeExpectedHeroPower,
  computeMasteryScaling,
  simulateCombatBalance,
  simulateFullHeroPower,
} from '../src/lib/combatScaling.ts';

const TARGETS = {
  climb: 0.85,
  matched: 1.2,
  overpowered: 1.8,
  boss: 1.05,
} as const;

console.log('=== CURRENT (combatScaling.ts) vs PROPOSED (BUILD_PROGRESS.md: 0.85 / 1.2 / 1.8 / 1.05) ===\n');

const rows = ENDLESS_BALANCE_ANCHORS.map((anchor) => {
  const mastery = computeMasteryScaling(anchor.expectedLevel);
  const heroPower = computeExpectedHeroPower(anchor.loop);
  const legacyNoPool = simulateCombatBalance(anchor.expectedLevel, anchor.loop, 2, 'standard');
  const curMatched = simulateFullHeroPower(anchor.expectedLevel, anchor.loop, anchor.expectedExternalPool, 1, 1, 'normal');
  const curBoss = simulateFullHeroPower(anchor.expectedLevel, anchor.loop, anchor.expectedExternalPool, 1, 1, 'boss');

  return {
    Loop: anchor.loop,
    Lv: anchor.expectedLevel,
    Mastery: mastery.rawMultiplier,
    ExtPool: anchor.expectedExternalPool,
    HeroPow: heroPower,
    LegacyRatio: legacyNoPool.effectiveRatio,
    CurNormThr: curMatched.enemyThreat,
    CurNormRat: curMatched.actualRatio,
    CurBossThr: curBoss.enemyThreat,
    CurBossRat: curBoss.actualRatio,
    NewClimbThr: Number((heroPower / TARGETS.climb).toFixed(3)),
    NewMatchThr: Number((heroPower / TARGETS.matched).toFixed(3)),
    NewOverThr: Number((heroPower / TARGETS.overpowered).toFixed(3)),
    NewBossThr: Number((heroPower / TARGETS.boss).toFixed(3)),
  };
});

console.table(rows);

const brandNewMastery = computeMasteryScaling(1);
const brandNewPower = Number((brandNewMastery.rawMultiplier * 1.0).toFixed(3));
const loop1HeroPower = computeExpectedHeroPower(1);
const loop1MatchedThreat = Number((loop1HeroPower / TARGETS.matched).toFixed(3));
const loop1BossThreat = Number((loop1HeroPower / TARGETS.boss).toFixed(3));

console.log('\n=== BRAND-NEW LOOP 1 CHARACTER (Lv 1, ext = 1.0) ===');
console.table([
  {
    Lv1HeroPower: brandNewPower,
    ExpectedLoop1HeroPower: loop1HeroPower,
    ProposedMatchedThreat: loop1MatchedThreat,
    RatioVsMatched: Number((brandNewPower / loop1MatchedThreat).toFixed(2)),
    ProposedBossThreat: loop1BossThreat,
    RatioVsBoss: Number((brandNewPower / loop1BossThreat).toFixed(2)),
  },
]);
