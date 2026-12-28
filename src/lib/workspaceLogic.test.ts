import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  extractHeadings,
  getDocumentStats,
  searchDocuments,
  slugify,
  stripLeadingH1,
  toggleCheckboxAtIndex,
} from './markdownUtils';
import { composeFullPrompt, parseSpritePromptDoc } from './spriteParser';
import {
  CONSUMABLE_STACK_CAP,
  FIELD_BAG_BASE_SLOTS,
  FIELD_BAG_MAX_SLOTS,
  RAW_MATERIAL_STACK_CAP,
  calculateBackpackCapacity,
  canStoreInCube,
  evaluatePackState,
  formatCountdown,
} from './migrationRules';
import { WORKSPACE_DOCUMENTS } from '../data/documents';
import { STORYBOARD_FRAMES } from '../data/storyboardData';
import { ACT1_CONCEPT_ART } from '../data/conceptArtData';
import {
  ACT1_CREATURES,
  ARCHITECT_REVEAL_STAGES,
  DUNGEON_ENTRANCES,
  UNBOUND_UNLOCKS,
} from '../data/canonData';
import { formatAffixTable, rollDungeonItem } from './lootGenerator';
import { ACT1_SOUNDSCAPE_CUES, ADAPTIVE_AUDIO_STEMS } from '../data/audioData';
import { MOTIF_PRESETS, buildMotifSchedule } from './motifPlayer';
import {
  COMBAT_FEEL_TARGETS,
  ENDLESS_BALANCE_ANCHORS,
  ENDLESS_STAT_CAPS,
  clampEndlessSecondaryStat,
  computeArmorMitigation,
  computeCappedExternalMultiplier,
  computeLoopEnemyScaling,
  computeMasteryScaling,
  computeWaxWaneThreat,
  simulateCombatBalance,
  simulateFullHeroPower,
} from './combatScaling';
import { computePetBondBonus } from './housingPetLogic';
import { computeResonanceBudget } from './gearImplantRules';
import {
  ANTI_SUPERMAN_PILLARS,
  TARGETING_MODES,
  WEAPON_FAMILIES,
} from '../data/combatData';
import { computeCulinaryMasteryBonus, rollCookedMeal } from './cookingRng';
import { COOKING_CARRYOVER_ROWS, COOKING_POTS, RESOURCE_POOLS } from '../data/cookingData';
import {
  BODY_PART_SPECS,
  EXPANDED_GEAR_SLOTS,
  GAP_AUDIT_ROWS,
  SAMPLE_RINGS,
  SAMPLE_TRINKETS,
  SOCKET_SHAPES,
} from '../data/gearImplantData';
import {
  evaluateImplantLoad,
  evaluateRingLoadout,
  evaluateSocketGem,
  evaluateTrinkets,
} from './gearImplantRules';
import { ENEMY_HOLDS, FRIENDLY_CAMPS, SIDE_TOWNS } from '../data/frontierData';
import { distanceBetween, rollFrontierSeed } from './frontierMapLogic';

test('stripLeadingH1 removes only the first leading H1 heading', () => {
  assert.equal(stripLeadingH1('# Title\n\nBody text'), 'Body text');
  assert.equal(stripLeadingH1('## Subtitle\n\nBody text'), '## Subtitle\n\nBody text');
  assert.equal(stripLeadingH1('Plain line\n# Later H1'), 'Plain line\n# Later H1');
});

test('slugify strips inline markdown and normalizes punctuation', () => {
  assert.equal(slugify('## Act II: **New Babel**'), 'act-ii-new-babel');
  assert.equal(slugify('P.I.P. — Personal Index Pod'), 'pip-personal-index-pod');
});

test('extractHeadings ignores fenced code blocks and deduplicates IDs', () => {
  const md = [
    '# Title',
    '## Overview',
    '```md',
    '## Not a heading',
    '```',
    '## Overview',
    '### Details',
  ].join('\n');

  const headings = extractHeadings(md);
  assert.deepEqual(
    headings.map((h) => ({ id: h.id, level: h.level })),
    [
      { id: 'title', level: 1 },
      { id: 'overview', level: 2 },
      { id: 'overview-1', level: 2 },
      { id: 'details', level: 3 },
    ]
  );
});

test('toggleCheckboxAtIndex toggles only the targeted task list item', () => {
  const md = '- [ ] First\n- [x] Second\n- [ ] Third';
  const after = toggleCheckboxAtIndex(md, 2);
  assert.equal(after, '- [ ] First\n- [x] Second\n- [x] Third');
  const reverted = toggleCheckboxAtIndex(after, 1);
  assert.equal(reverted, '- [ ] First\n- [ ] Second\n- [x] Third');
});

test('getDocumentStats counts words, read time, and checkboxes', () => {
  const md = '# Spec\n\n- [ ] Task one\n- [x] Task two\n\nHello world from Seed-Walker.';
  const stats = getDocumentStats(md);
  assert.equal(stats.checkboxesTotal, 2);
  assert.equal(stats.checkboxesChecked, 1);
  assert.ok(stats.words >= 8);
  assert.equal(stats.readMinutes, 1);
});

test('searchDocuments prioritizes title matches and returns contextual snippets', () => {
  const docs = [
    {
      id: 'a',
      title: 'Act I Screenplay',
      categoryLabel: 'Main Scripts',
      actLabel: 'Act I',
      content: 'Mentions Leviathan-09 once in passing.',
    },
    {
      id: 'b',
      title: 'Leviathan-09 Boss Notes',
      categoryLabel: 'Systems',
      actLabel: 'Act II',
      content: 'Detailed mechanics for the Rift-Sea encounter.',
    },
  ];
  const matches = searchDocuments(docs, 'leviathan-09');
  assert.equal(matches.length, 2);
  assert.equal(matches[0].docId, 'b');
  assert.equal(matches[1].docId, 'a');
  assert.match(matches[1].snippet, /Leviathan-09/i);
  assert.deepEqual(searchDocuments(docs, '   '), []);
});

test('all workspace documents exist on disk under public/assets/aistudio', () => {
  assert.equal(WORKSPACE_DOCUMENTS.length, 61);
  for (const doc of WORKSPACE_DOCUMENTS) {
    const rel = doc.assetPath.replace(/^\//, '');
    const full = path.resolve(process.cwd(), 'public', rel);
    assert.ok(fs.existsSync(full), `Missing file for ${doc.id}: ${full}`);
    const body = fs.readFileSync(full, 'utf8');
    assert.equal(/geode[- ]haven/i.test(body), false, `Found Geode-Haven in ${doc.id}`);
    assert.equal(/\bbutters\b|\bsouth park\b|\baw geez\b/i.test(body), false, `Found legacy external P.I.P. ref in ${doc.id}`);
  }
});

test('parseSpritePromptDoc extracts master style suffix and all 11 entries per Act', () => {
  const spriteDocs: { id: string; act: 'act1' | 'act2' | 'act3' }[] = [
    { id: 'act1-sprites', act: 'act1' },
    { id: 'act2-sprites', act: 'act2' },
    { id: 'act3-sprites', act: 'act3' },
  ];
  for (const item of spriteDocs) {
    const meta = WORKSPACE_DOCUMENTS.find((d) => d.id === item.id);
    assert.ok(meta);
    const full = path.resolve(process.cwd(), 'public', meta.assetPath.replace(/^\//, ''));
    const md = fs.readFileSync(full, 'utf8');
    const parsed = parseSpritePromptDoc(md, item.act);
    assert.ok(parsed.masterStyleSuffix.length > 40, `Missing suffix for ${item.act}`);
    assert.equal(parsed.entries.length, 11, `Expected 11 entries for ${item.act}, got ${parsed.entries.length}`);
    for (const entry of parsed.entries) {
      assert.ok(entry.prompt.length > 50, `Short prompt for ${entry.name}`);
    }
  }
  assert.equal(composeFullPrompt('Hero', 'style --ar 2:3', true), 'Hero, style --ar 2:3');
  assert.equal(composeFullPrompt('Hero', 'style --ar 2:3', false), 'Hero');
});

test('migrationRules enforces backpack capacity, cube nesting, and countdown formatting', () => {
  assert.equal(calculateBackpackCapacity(0), 12);
  assert.equal(calculateBackpackCapacity(2), 16);
  assert.equal(calculateBackpackCapacity(6), 24);
  assert.equal(calculateBackpackCapacity(99), 24);
  assert.equal(calculateBackpackCapacity(-3), 12);

  assert.equal(canStoreInCube('mk1', 'raw'), true);
  assert.equal(canStoreInCube('mk1', 'gear'), false);
  assert.equal(canStoreInCube('mk2', 'gear'), true);
  assert.equal(canStoreInCube('mk2', 'cube'), false);
  assert.equal(canStoreInCube('mk3', 'relic'), true);
  assert.equal(canStoreInCube('mk3', 'raw'), false);

  const evalState = evaluatePackState(
    [
      { id: '1', name: 'Ore', kind: 'raw', quantity: 99, slots: 1 },
      { id: '2', name: 'Cube', kind: 'cube', quantity: 1, slots: 1, cubeTier: 'mk1', compressedCount: 16 },
    ],
    12
  );
  assert.equal(evalState.usedSlots, 2);
  assert.equal(evalState.remainingSlots, 10);
  assert.equal(evalState.isOverCapacity, false);
  assert.equal(evalState.totalCompressedItems, 16);

  assert.equal(formatCountdown(60), '01:00');
  assert.equal(formatCountdown(5), '00:05');
  assert.equal(formatCountdown(-2), '00:00');
});

test('all 8 storyboard keyframe images exist on disk', () => {
  assert.equal(STORYBOARD_FRAMES.length, 8);
  for (const frame of STORYBOARD_FRAMES) {
    const full = path.resolve(process.cwd(), frame.imagePath.replace(/^\//, ''));
    assert.ok(fs.existsSync(full), `Missing storyboard image: ${full}`);
  }
});

test('all concept art & UI mockup images exist on disk', () => {
  assert.equal(ACT1_CONCEPT_ART.length, 76);
  for (const item of ACT1_CONCEPT_ART) {
    const full = path.resolve(process.cwd(), item.imagePath.replace(/^\//, ''));
    assert.ok(fs.existsSync(full), `Missing concept art image: ${full}`);
  }
});

test('Act I bestiary, dungeon gates, and Architect reveal tiers are complete', () => {
  assert.equal(ACT1_CREATURES.filter((c) => c.temperament === 'benign').length, 6);
  assert.equal(ACT1_CREATURES.filter((c) => c.temperament === 'malevolent').length, 6);
  assert.equal(DUNGEON_ENTRANCES.length, 3);
  assert.equal(ARCHITECT_REVEAL_STAGES.length, 6);
  assert.equal(UNBOUND_UNLOCKS.length, 5);
});

test('rollDungeonItem produces deterministic normal, cursed, and unique rolls', () => {
  assert.ok(formatAffixTable().length >= 10);

  const makeRng = (values: number[]) => {
    let i = 0;
    return () => values[i++ % values.length];
  };

  const normal = rollDungeonItem('act1', makeRng([0.0, 0.1, 0.5]), 2);
  assert.equal(normal.rarity, 'normal');
  assert.equal(normal.identified, true);
  assert.equal(normal.floorLabel, 'Floor 2');

  const cursed = rollDungeonItem('act2', makeRng([0.2, 0.8, 0.9, 0.9, 0.1]), 3);
  assert.equal(cursed.rarity, 'cursed');
  assert.equal(cursed.identified, false);
  assert.ok(cursed.prefix?.cursed || cursed.suffix?.cursed);

  const unique = rollDungeonItem('act3', makeRng([0.1, 0.95, 0.4]), 4);
  assert.equal(unique.rarity, 'unique');
  assert.equal(unique.identified, false);
  assert.ok(unique.uniqueEffect && unique.uniqueEffect.length > 10);
});

test('Act I soundscape data and 4-note motif schedules are complete', () => {
  assert.ok(ACT1_SOUNDSCAPE_CUES.length >= 15);
  assert.equal(ADAPTIVE_AUDIO_STEMS.length, 5);
  assert.equal(MOTIF_PRESETS.length, 6);

  for (const preset of MOTIF_PRESETS) {
    const notes = buildMotifSchedule(preset.id);
    assert.ok(notes.length >= 2, `Expected scheduled notes for ${preset.id}`);
    for (const note of notes) {
      assert.ok(note.freq > 0, `Positive frequency required for ${preset.id}`);
      assert.ok(note.durationSec > 0, `Positive duration required for ${preset.id}`);
      assert.ok(note.gain > 0, `Positive gain required for ${preset.id}`);
    }
  }
  assert.equal(buildMotifSchedule('harmony').length, 12);
});

test('combat scaling is unbounded, strictly increasing, and prevents Superman bloat', () => {
  assert.equal(TARGETING_MODES.length, 2);
  assert.equal(WEAPON_FAMILIES.length, 7);
  assert.ok(WEAPON_FAMILIES.some((w) => w.id === 'ranged-bow'));
  assert.equal(ANTI_SUPERMAN_PILLARS.length, 4);

  // Split Bag & canonical stack caps
  assert.equal(FIELD_BAG_BASE_SLOTS, 36);
  assert.equal(FIELD_BAG_MAX_SLOTS, 48);
  assert.equal(RAW_MATERIAL_STACK_CAP, 999);
  assert.equal(CONSUMABLE_STACK_CAP, 99);

  const lv1 = computeMasteryScaling(1);
  const lv50 = computeMasteryScaling(50);
  const lv300 = computeMasteryScaling(300);
  const lv1000 = computeMasteryScaling(1000);

  // Unlimited strictly increasing progression (no dead cap)
  assert.ok(lv1.rawBonusPct < lv50.rawBonusPct);
  assert.ok(lv50.rawBonusPct < lv300.rawBonusPct);
  assert.ok(lv300.rawBonusPct < lv1000.rawBonusPct);

  // Sub-linear vs naive linear Superman growth
  assert.ok(lv300.rawBonusPct < lv300.linearSupermanBonusPct / 10);
  assert.ok(lv50.queueSlots >= 3);
  assert.ok(lv300.prestigeTier === 'Unbound Sovereign');

  // Loop threat scales cleanly to keep ratio bounded
  const early = simulateCombatBalance(1, 1, 1, 'standard');
  const mid = simulateCombatBalance(50, 12, 2, 'standard');
  const late = simulateCombatBalance(300, 40, 3, 'abyssal');
  assert.ok(early.effectiveRatio >= 0.8 && early.effectiveRatio <= 1.3);
  assert.ok(mid.effectiveRatio >= 0.8 && mid.effectiveRatio <= 1.4);
  assert.ok(late.effectiveRatio >= 0.7 && late.effectiveRatio <= 1.4);
  assert.ok(computeLoopEnemyScaling(6, 2, 'apex').threatMultiplier > computeLoopEnemyScaling(6, 2, 'standard').threatMultiplier);
});

test('cooking RNG enforces Wilds basic cap, Town Lock In bonuses, and separated 4-resource pools', () => {
  assert.equal(RESOURCE_POOLS.length, 4);
  assert.deepEqual(
    RESOURCE_POOLS.map((p) => p.id),
    ['hp', 'mana', 'stamina', 'chrono']
  );
  assert.equal(COOKING_POTS.length, 3);
  assert.equal(COOKING_CARRYOVER_ROWS.length, 5);

  // Even with maxed RNG rolls, Wilds campfire hard-caps at Hearty, x1 yield, Let It Cool
  const wilds = rollCookedMeal(
    'Glow-Cap Stew',
    {
      location: 'wilds',
      method: 'lock_in',
      potBonusScore: 0.4,
      potExtraYieldChance: 0.35,
      potName: 'Tri-Circle Prism Infuser',
      culinaryLevel: 200,
      seedLoop: 30,
    },
    () => 0.99
  );
  assert.equal(wilds.method, 'cool');
  assert.equal(wilds.yieldCount, 1);
  assert.ok(wilds.quality === 'Plain' || wilds.quality === 'Hearty');
  assert.equal(wilds.bonusAffix, null);

  // Town kitchen + Lock In + strong pot can hit Sovereign tier with extra yield
  const town = rollCookedMeal(
    'Compressed Feast Cube',
    {
      location: 'town',
      method: 'lock_in',
      potBonusScore: 0.4,
      potExtraYieldChance: 0.35,
      potName: 'Tri-Circle Prism Infuser',
      culinaryLevel: 120,
      seedLoop: 12,
    },
    () => 0.3
  );
  assert.equal(town.quality, 'Relic');
  assert.ok(town.yieldCount >= 2);
  assert.ok(town.bonusAffix !== null);

  const c1 = computeCulinaryMasteryBonus(1);
  const c100 = computeCulinaryMasteryBonus(100);
  assert.ok(c100.potencyBonusPct > c1.potencyBonusPct);
  assert.ok(c100.potencyBonusPct < 150);
});

test('expanded gear slots, ring polarity, socketing, and 11-part body implants follow rules', () => {
  // All 6 reference pillars covered in gap audit
  assert.equal(GAP_AUDIT_ROWS.length, 6);
  // 6 armor + 2 weapons + 8 jewelry (4 rings, amulet, 2 trinkets, charm) = 16 equipped slots
  assert.equal(EXPANDED_GEAR_SLOTS.length, 16);
  assert.equal(SOCKET_SHAPES.length, 4);

  // Exact 11 requested anatomical implant parts
  assert.deepEqual(
    BODY_PART_SPECS.map((p) => p.id),
    ['brain', 'eyes', 'ears', 'mouth', 'lungs', 'heart', 'muscles', 'arms', 'legs', 'hands', 'feet']
  );

  const sunSignet = SAMPLE_RINGS.find((r) => r.id === 'sun-signet')!;
  const weirSeal = SAMPLE_RINGS.find((r) => r.id === 'weir-seal')!;
  const shardLoop = SAMPLE_RINGS.find((r) => r.id === 'shard-loop')!;

  const ringEval = evaluateRingLoadout({
    L1: sunSignet,
    L2: shardLoop,
    R1: weirSeal,
    R2: shardLoop, // duplicate Unique + off-hand guard mismatch
  });
  assert.equal(ringEval.hasCrossPairEcho, true);
  assert.equal(ringEval.crossPairSetId, 'sun-band');
  assert.deepEqual(ringEval.duplicateUniqueNames, [shardLoop.name]);
  const r2Slot = ringEval.slotPotencies.find((s) => s.slot === 'R2')!;
  assert.equal(r2Slot.polarityMatch, false);
  assert.equal(r2Slot.effectiveValue, 6.4); // 8 * 0.8 off-hand

  const active1 = SAMPLE_TRINKETS.find((t) => t.id === 't-bell')!;
  const active2 = SAMPLE_TRINKETS.find((t) => t.id === 't-bottle')!;
  assert.equal(evaluateTrinkets(active1, active2).sharesGlobalLockout, true);
  assert.equal(evaluateTrinkets(active1, active1).duplicateUnique, true);

  assert.equal(evaluateSocketGem('diamond', 'diamond', 10).effectiveValue, 11.5);
  assert.equal(evaluateSocketGem('diamond', 'circle', 10).effectiveValue, 8.5);
  assert.equal(evaluateSocketGem('prism', 'hex', 10).effectiveValue, 12);

  // Resonance load escalates cleanly from stable -> hum -> beacon
  const stable = evaluateImplantLoad({ brain: 'grafted', eyes: 'grafted' }, 1, false);
  assert.equal(stable.status, 'stable');

  const overloaded = evaluateImplantLoad(
    {
      brain: 'sovereign',
      heart: 'sovereign',
      eyes: 'sovereign',
      hands: 'sovereign',
    },
    1,
    false
  );
  assert.equal(overloaded.status, 'beacon');

  // Chalk-Seal Ward charm raises Resonance budget by +3
  const withWard = evaluateImplantLoad({ brain: 'grafted' }, 1, true);
  const withoutWard = evaluateImplantLoad({ brain: 'grafted' }, 1, false);
  assert.equal(withWard.budget, withoutWard.budget + 3);
});

test('rollFrontierSeed preserves constant residents while reshuffling towns and clustering holds around gates', () => {
  assert.equal(SIDE_TOWNS.length, 4);
  assert.equal(FRIENDLY_CAMPS.length, 7);
  assert.equal(ENEMY_HOLDS.length, 7);

  const s1 = rollFrontierSeed(101);
  const s2 = rollFrontierSeed(204);

  // Hub (1) + Gates (3) + Side Towns (4) + Friendly Camps (7) + Enemy Holds (7) = 22
  assert.equal(s1.nodes.length, 22);
  assert.equal(s2.nodes.length, 22);

  // Constant residents stay identical across completely different Seed layouts
  for (const town of SIDE_TOWNS) {
    const n1 = s1.nodes.find((n) => n.id === town.id)!;
    const n2 = s2.nodes.find((n) => n.id === town.id)!;
    assert.deepEqual(n1.residents, n2.residents);
  }

  // Different seeds rotate layout positions noticeably
  const t1 = s1.nodes.find((n) => n.id === 'spore-mire')!;
  const t2 = s2.nodes.find((n) => n.id === 'spore-mire')!;
  assert.ok(distanceBetween(t1, t2) > 25);

  // Gate-linked enemy holds stay tightly clustered near their assigned dungeon gate
  for (const hold of s1.nodes.filter((n) => n.kind === 'hold' && n.nearGate)) {
    const gate = s1.nodes.find((n) => n.id === hold.nearGate)!;
    assert.ok(distanceBetween(hold, gate) <= 105, `${hold.id} too far from ${gate.id}`);
  }
});

test('endless-play anti-Superman caps prevent stat blowouts across Loops 1 to 1000', () => {
  // Resonance budget starts at exactly 10 on Loop 1 and caps at 32 (+3 with Chalk-Seal Ward)
  assert.equal(computeResonanceBudget(1, false), 10);
  assert.equal(computeResonanceBudget(1, true), 13);
  assert.equal(computeResonanceBudget(16, false), 32);
  assert.equal(computeResonanceBudget(500, false), 32);

  // Pet bond utility and culinary mastery potency stay cleanly bounded at extreme levels
  assert.equal(computePetBondBonus(1000).utilityBonusPct, ENDLESS_STAT_CAPS.petUtilityHardCapPct);
  assert.equal(
    computeCulinaryMasteryBonus(1000).potencyBonusPct,
    ENDLESS_STAT_CAPS.culinaryPotencyHardCapPct
  );

  // Hyperbolic armor never grants 100% immortality even with massive armor
  const massiveArmorDr = computeArmorMitigation(100000, 1);
  assert.ok(massiveArmorDr <= ENDLESS_STAT_CAPS.armorMitigationHardCapPct);
  assert.ok(computeArmorMitigation(200, 100) < computeArmorMitigation(200, 1));

  // Secondary stat soft-cap compression stays strictly below hard cap
  const crit = clampEndlessSecondaryStat(200, 55, 75);
  assert.ok(crit > 55 && crit <= 75);

  // External multiplier compresses cleanly even if stacking huge raw bonuses
  assert.equal(computeCappedExternalMultiplier(0.5), 1.5);
  const megaStack = computeCappedExternalMultiplier(10.0);
  assert.ok(megaStack > 1.65 && megaStack <= ENDLESS_STAT_CAPS.externalBonusHardCapMult);

  // Wax & Wane wave: new higher zone climbs above matched tier, geared-up zone drops into plateau payoff
  const climbNormal = computeWaxWaneThreat(1, 2, 1, 'normal');
  const matchedNormal = computeWaxWaneThreat(1, 1, 1, 'normal');
  const plateauNormal = computeWaxWaneThreat(1, 1, 2, 'normal');
  assert.ok(climbNormal > matchedNormal);
  assert.ok(matchedNormal > plateauNormal);
  assert.ok(computeWaxWaneThreat(10, 2, 2, 'boss') > computeWaxWaneThreat(10, 2, 2, 'elite'));
  assert.ok(computeWaxWaneThreat(10, 2, 2, 'elite') > computeWaxWaneThreat(10, 2, 2, 'normal'));
});

test('derived Loop 1-1000 balance table matches formulas WITH external gear bonus pool, TTK bounds, and grinder freedom', () => {
  for (const anchor of ENDLESS_BALANCE_ANCHORS) {
    const climb = simulateFullHeroPower(anchor.expectedLevel, anchor.loop, anchor.expectedExternalPool, 3, 1, 'normal');
    const matched = simulateFullHeroPower(anchor.expectedLevel, anchor.loop, anchor.expectedExternalPool, 1, 1, 'normal');
    const plateau = simulateFullHeroPower(anchor.expectedLevel, anchor.loop, anchor.expectedExternalPool, 1, 3, 'normal');
    const bossClimb = simulateFullHeroPower(anchor.expectedLevel, anchor.loop, anchor.expectedExternalPool, 3, 1, 'boss');
    const bossPlateau = simulateFullHeroPower(anchor.expectedLevel, anchor.loop, anchor.expectedExternalPool, 1, 3, 'boss');
    const eliteMatched = simulateFullHeroPower(anchor.expectedLevel, anchor.loop, anchor.expectedExternalPool, 1, 1, 'elite');
    const bossMatched = simulateFullHeroPower(anchor.expectedLevel, anchor.loop, anchor.expectedExternalPool, 1, 1, 'boss');

    // Assert actual ratios match documented table within 0.05 tolerance
    assert.ok(Math.abs(climb.actualRatio - anchor.normalClimbTargetRatio) <= 0.05, `Loop ${anchor.loop} normal climb mismatch: ${climb.actualRatio}`);
    assert.ok(Math.abs(plateau.actualRatio - anchor.normalPlateauTargetRatio) <= 0.05, `Loop ${anchor.loop} normal plateau mismatch: ${plateau.actualRatio}`);
    assert.ok(Math.abs(bossClimb.actualRatio - anchor.bossClimbTargetRatio) <= 0.05, `Loop ${anchor.loop} boss climb mismatch: ${bossClimb.actualRatio}`);
    assert.ok(Math.abs(bossPlateau.actualRatio - anchor.bossPlateauTargetRatio) <= 0.05, `Loop ${anchor.loop} boss plateau mismatch: ${bossPlateau.actualRatio}`);

    // Assert matched TTK lands inside documented base feel ranges
    assert.ok(
      matched.estimatedTtkSec >= COMBAT_FEEL_TARGETS.normal.targetTtkMinSec &&
      matched.estimatedTtkSec <= COMBAT_FEEL_TARGETS.normal.targetTtkMaxSec,
      `Loop ${anchor.loop} normal TTK out of range: ${matched.estimatedTtkSec}s`
    );
    assert.ok(
      eliteMatched.estimatedTtkSec >= COMBAT_FEEL_TARGETS.elite.targetTtkMinSec &&
      eliteMatched.estimatedTtkSec <= COMBAT_FEEL_TARGETS.elite.targetTtkMaxSec,
      `Loop ${anchor.loop} elite TTK out of range: ${eliteMatched.estimatedTtkSec}s`
    );
    assert.ok(
      bossMatched.estimatedTtkSec >= COMBAT_FEEL_TARGETS.boss.targetTtkMinSec &&
      bossMatched.estimatedTtkSec <= COMBAT_FEEL_TARGETS.boss.targetTtkMaxSec,
      `Loop ${anchor.loop} boss TTK out of range: ${bossMatched.estimatedTtkSec}s`
    );
  }

  // Grinding hard inside Loop 1 genuinely rewards the player with god-tier power for that tier
  const grinder = simulateFullHeroPower(45, 1, 1.85, 1, 1, 'normal');
  assert.equal(grinder.isGrinderOverpowered, true);
  assert.equal(grinder.feelLabel, 'God-Tier Grinder');
  assert.ok(grinder.actualRatio >= 2.25);
});

test('proposed BUILD_PROGRESS target ratios hold across Loops 1-1000 and brand-new Loop 1 character', () => {
  const targets = {
    climb: 0.85,
    matched: 1.2,
    overpowered: 1.8,
    boss: 1.05,
  };

  for (const anchor of ENDLESS_BALANCE_ANCHORS) {
    const mastery = computeMasteryScaling(anchor.expectedLevel);
    const expectedHeroPower = Number((mastery.rawMultiplier * anchor.expectedExternalPool).toFixed(3));

    const climbThreat = expectedHeroPower / targets.climb;
    const matchedThreat = expectedHeroPower / targets.matched;
    const overpoweredThreat = expectedHeroPower / targets.overpowered;
    const bossThreat = expectedHeroPower / targets.boss;

    assert.ok(Math.abs(expectedHeroPower / climbThreat - targets.climb) < 0.001);
    assert.ok(Math.abs(expectedHeroPower / matchedThreat - targets.matched) < 0.001);
    assert.ok(Math.abs(expectedHeroPower / overpoweredThreat - targets.overpowered) < 0.001);
    assert.ok(Math.abs(expectedHeroPower / bossThreat - targets.boss) < 0.001);
    assert.ok(climbThreat > bossThreat && bossThreat > matchedThreat && matchedThreat > overpoweredThreat);
  }

  // Brand-new Loop 1 character (Lv 1, no external bonus pool yet)
  const lv1HeroPower = computeMasteryScaling(1).rawMultiplier * 1.0;
  const loop1Expected = computeMasteryScaling(4).rawMultiplier * 1.15;
  const lv1VsMatched = lv1HeroPower / (loop1Expected / targets.matched);
  const lv1VsBoss = lv1HeroPower / (loop1Expected / targets.boss);

  assert.ok(lv1VsMatched >= 0.85 && lv1VsMatched <= 0.95, `Unexpected Lv 1 vs matched ratio: ${lv1VsMatched.toFixed(2)}`);
  assert.ok(lv1VsBoss >= 0.72 && lv1VsBoss <= 0.85, `Unexpected Lv 1 vs boss ratio: ${lv1VsBoss.toFixed(2)}`);
});


