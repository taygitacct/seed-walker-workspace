import {
  BODY_PART_SPECS,
  type BodyPartId,
  type ImplantTier,
  type SampleRing,
  type SampleTrinket,
  type SocketShape,
} from '../data/gearImplantData';

export interface RingEvaluation {
  slotPotencies: { slot: 'L1' | 'L2' | 'R1' | 'R2'; ring: SampleRing; effectiveValue: number; polarityMatch: boolean; drMultiplier: number }[];
  duplicateUniqueNames: string[];
  hasCrossPairEcho: boolean;
  crossPairSetId: string | null;
}

const DIMINISHING_FACTORS = [1.0, 1.0, 0.7, 0.5];

export function evaluateRingLoadout(
  rings: Record<'L1' | 'L2' | 'R1' | 'R2', SampleRing | null>
): RingEvaluation {
  const orderedSlots: ('L1' | 'L2' | 'R1' | 'R2')[] = ['L1', 'L2', 'R1', 'R2'];
  const statCounts = new Map<string, number>();
  const uniqueCounts = new Map<string, number>();

  for (const slot of orderedSlots) {
    const r = rings[slot];
    if (r?.unique) {
      uniqueCounts.set(r.name, (uniqueCounts.get(r.name) ?? 0) + 1);
    }
  }

  const duplicateUniqueNames = Array.from(uniqueCounts.entries())
    .filter(([, count]) => count > 1)
    .map(([name]) => name);

  const slotPotencies = orderedSlots
    .map((slot) => {
      const ring = rings[slot];
      if (!ring) return null;
      const expectedPolarity = slot.startsWith('L') ? 'action' : 'guard';
      const polarityMatch = ring.polarity === expectedPolarity;
      const count = statCounts.get(ring.statKey) ?? 0;
      statCounts.set(ring.statKey, count + 1);
      const drMultiplier = DIMINISHING_FACTORS[Math.min(count, DIMINISHING_FACTORS.length - 1)];
      const effectiveValue = Math.round(
        ring.baseValue * (polarityMatch ? 1.0 : 0.8) * drMultiplier * 10
      ) / 10;

      return { slot, ring, effectiveValue, polarityMatch, drMultiplier };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const leftSets = new Set(
    [rings.L1?.setId, rings.L2?.setId].filter((id): id is string => Boolean(id))
  );
  const rightMatch = [rings.R1?.setId, rings.R2?.setId].find(
    (id): id is string => Boolean(id && leftSets.has(id))
  );

  return {
    slotPotencies,
    duplicateUniqueNames,
    hasCrossPairEcho: Boolean(rightMatch),
    crossPairSetId: rightMatch ?? null,
  };
}

export interface TrinketEvaluation {
  activeCount: number;
  sharesGlobalLockout: boolean;
  duplicateUnique: boolean;
  summary: string;
}

export function evaluateTrinkets(
  t1: SampleTrinket | null,
  t2: SampleTrinket | null
): TrinketEvaluation {
  const list = [t1, t2].filter((t): t is SampleTrinket => Boolean(t));
  const activeCount = list.filter((t) => t.mode === 'active').length;
  const duplicateUnique = Boolean(t1 && t2 && t1.id === t2.id && t1.unique);
  const sharesGlobalLockout = activeCount === 2;

  let summary = 'No trinkets equipped.';
  if (duplicateUnique) {
    summary = 'Duplicate Unique trinket blocked — swap one slot for a different relic.';
  } else if (sharesGlobalLockout) {
    summary = '2 Active trinkets equipped: both share a 20s global trigger lockout.';
  } else if (activeCount === 1 && list.length === 2) {
    summary = 'Optimal balance: 1 Active trigger + 1 reliable Passive bonus.';
  } else if (list.length === 2) {
    summary = 'Double Passive setup: zero cooldown overhead, steady baseline gains.';
  } else if (list.length === 1) {
    summary = `1 ${list[0].mode === 'active' ? 'Active' : 'Passive'} trinket equipped.`;
  }

  return { activeCount, sharesGlobalLockout, duplicateUnique, summary };
}

export interface SocketEvaluation {
  multiplier: number;
  effectiveValue: number;
  status: 'prism' | 'matched' | 'mismatched';
  note: string;
}

export function evaluateSocketGem(
  socketShape: SocketShape,
  gemShape: Exclude<SocketShape, 'prism'>,
  baseValue: number
): SocketEvaluation {
  if (socketShape === 'prism') {
    return {
      multiplier: 1.2,
      effectiveValue: Math.round(baseValue * 1.2 * 10) / 10,
      status: 'prism',
      note: 'Tri-Circle Prism socket boosts any gem by +20%.',
    };
  }
  if (socketShape === gemShape) {
    return {
      multiplier: 1.15,
      effectiveValue: Math.round(baseValue * 1.15 * 10) / 10,
      status: 'matched',
      note: 'Shape match awards +15% potency.',
    };
  }
  return {
    multiplier: 0.85,
    effectiveValue: Math.round(baseValue * 0.85 * 10) / 10,
    status: 'mismatched',
    note: 'Off-shape fit works at 85% potency (never locked out).',
  };
}

export function computeResonanceBudget(seedLoop: number, chalkWard = false): number {
  const safeLoop = Math.max(1, Math.floor(seedLoop));
  const raw = 10 + Math.round(5.5 * Math.log2(safeLoop + 0.5));
  const capped = Math.min(32, raw);
  return capped + (chalkWard ? 3 : 0);
}

export type ResonanceStatus = 'stable' | 'hum' | 'beacon';

export interface ImplantLoadEvaluation {
  installedCount: number;
  totalLoad: number;
  budget: number;
  ratioPct: number;
  status: ResonanceStatus;
  riskNote: string;
}

export function evaluateImplantLoad(
  installed: Partial<Record<BodyPartId, ImplantTier>>,
  seedLoop: number,
  chalkWard = false
): ImplantLoadEvaluation {
  let installedCount = 0;
  let totalLoad = 0;

  for (const part of BODY_PART_SPECS) {
    const tier = installed[part.id] ?? 'none';
    if (tier !== 'none') {
      installedCount += 1;
      totalLoad += part.loadByTier[tier];
    }
  }

  const budget = computeResonanceBudget(seedLoop, chalkWard);
  const ratioPct = Math.round((totalLoad / budget) * 100);

  if (ratioPct > 125) {
    return {
      installedCount,
      totalLoad,
      budget,
      ratioPct,
      status: 'beacon',
      riskNote:
        'Architect Beacon: extra Leak-Wraith spawns, subtle metronome ticks, and higher Cursed drop odds.',
    };
  }
  if (ratioPct > 100) {
    return {
      installedCount,
      totalLoad,
      budget,
      ratioPct,
      status: 'hum',
      riskNote:
        'Overclocked Hum: anomaly drop luck up slightly; mild extra Stamina/Chrono drain.',
    };
  }
  return {
    installedCount,
    totalLoad,
    budget,
    ratioPct,
    status: 'stable',
    riskNote: 'Stable Resonance: full implant benefits with calm baseline signal.',
  };
}
