export type CookingLocation = 'wilds' | 'town';
export type CookingMethod = 'cool' | 'lock_in';
export type MealQuality = 'Plain' | 'Hearty' | 'Vintage' | 'Relic' | 'Sovereign';

export interface CookingPotSpec {
  id: string;
  name: string;
  tierLabel: string;
  bonusScore: number;
  carryNote: string;
  extraYieldChance: number;
}

export interface CookedMealRoll {
  recipeName: string;
  location: CookingLocation;
  method: CookingMethod;
  potName: string;
  quality: MealQuality;
  yieldCount: number;
  buffMagnitudePct: number;
  bonusAffix: string | null;
  ingredientSaved: boolean;
  volatile: boolean;
}

const QUALITY_RANK_ORDER: MealQuality[] = [
  'Plain',
  'Hearty',
  'Vintage',
  'Relic',
  'Sovereign',
];

const STANDARD_MEAL_AFFIXES = [
  '+10% Mana Regen',
  '+8% Stamina Recovery',
  '+12% Monsoon Move Speed',
  '+6% Chrono-Charge Gain',
  '+10% Hearth-Spool Potency',
  '+8% Loot Luck',
];

const VOLATILE_MEAL_AFFIXES = [
  'Spicy/Volatile: +22% Crit Damage, −8% Max HP',
  'Overheated/Volatile: +18% Cast Speed, −10% Mana Regen',
  'Static-Tinged/Volatile: +20% Attack Power, −12% Light Radius',
];

export const QUALITY_MULTIPLIER: Record<MealQuality, number> = {
  Plain: 1.0,
  Hearty: 1.18,
  Vintage: 1.38,
  Relic: 1.58,
  Sovereign: 1.82,
};

/**
 * Unbounded logarithmic Culinary Mastery boost (never hits a hard cap,
 * tapers smoothly to avoid Superman-effect buff explosions across Loops).
 */
export function computeCulinaryMasteryBonus(rawLevel: number): {
  level: number;
  potencyBonusPct: number;
  qualityRollBoost: number;
  saveIngredientChance: number;
} {
  const level = Math.max(1, Math.floor(rawLevel));
  return {
    level,
    potencyBonusPct: Math.min(110, Number((42 * Math.log(1 + level / 10)).toFixed(1))),
    qualityRollBoost: Math.min(0.45, Number((0.12 * Math.log(1 + level / 8)).toFixed(3))),
    saveIngredientChance: Math.min(0.35, Number((0.08 * Math.log(1 + level / 10)).toFixed(3))),
  };
}

/**
 * Pure deterministic-injectable meal roller implementing locked canon rules:
 * - Wilds campfire strictly caps at Basic (Plain/Hearty), x1 yield, "Let It Cool" only.
 * - Town kitchen unlocks full RNG quality tiers (Plain -> Sovereign) and "Lock In" bonuses.
 */
export function rollCookedMeal(
  recipeName: string,
  options: {
    location: CookingLocation;
    method: CookingMethod;
    potBonusScore: number;
    potExtraYieldChance: number;
    potName: string;
    culinaryLevel: number;
    seedLoop: number;
  },
  rng: () => number = Math.random
): CookedMealRoll {
  const mastery = computeCulinaryMasteryBonus(options.culinaryLevel);
  const loopBoost = Math.min(0.28, 0.08 * Math.log(1 + Math.max(0, options.seedLoop - 1)));
  const effectiveMethod: CookingMethod =
    options.location === 'wilds' ? 'cool' : options.method;

  const r1 = rng();
  const r2 = rng();
  const r3 = rng();

  let qualityIndex = 0;

  if (options.location === 'wilds') {
    // Hard cap: road cooking never reaches Vintage/Relic/Sovereign
    qualityIndex = r1 + mastery.qualityRollBoost * 0.25 >= 0.78 ? 1 : 0;
  } else {
    const methodBoost = effectiveMethod === 'lock_in' ? 0.24 : 0.0;
    const score = r1 + mastery.qualityRollBoost + loopBoost + options.potBonusScore + methodBoost;

    if (score >= 1.48) qualityIndex = 4; // Sovereign
    else if (score >= 1.2) qualityIndex = 3; // Relic
    else if (score >= 0.9) qualityIndex = 2; // Vintage
    else if (score >= 0.52) qualityIndex = 1; // Hearty
    else qualityIndex = 0; // Plain
  }

  const quality = QUALITY_RANK_ORDER[qualityIndex];

  let yieldCount = 1;
  if (options.location === 'town') {
    if (effectiveMethod === 'lock_in' && r2 < 0.65 + options.potExtraYieldChance) {
      yieldCount += 1;
    }
    if (effectiveMethod === 'lock_in' && qualityIndex >= 3 && r3 < 0.35) {
      yieldCount += 1;
    }
  }

  const buffMagnitudePct = Math.round(
    100 * QUALITY_MULTIPLIER[quality] * (1 + mastery.potencyBonusPct / 100)
  );

  let bonusAffix: string | null = null;
  let volatile = false;
  if (options.location === 'town' && (effectiveMethod === 'lock_in' || qualityIndex >= 2)) {
    const volatileRoll = rng();
    const affixRoll = rng();
    if (volatileRoll < 0.22 + (options.seedLoop >= 3 ? 0.08 : 0)) {
      volatile = true;
      bonusAffix =
        VOLATILE_MEAL_AFFIXES[Math.floor(affixRoll * VOLATILE_MEAL_AFFIXES.length) % VOLATILE_MEAL_AFFIXES.length];
    } else {
      bonusAffix =
        STANDARD_MEAL_AFFIXES[Math.floor(affixRoll * STANDARD_MEAL_AFFIXES.length) % STANDARD_MEAL_AFFIXES.length];
    }
  }

  const ingredientSaved =
    options.location === 'town' &&
    effectiveMethod === 'lock_in' &&
    rng() < mastery.saveIngredientChance;

  return {
    recipeName,
    location: options.location,
    method: effectiveMethod,
    potName: options.location === 'wilds' ? 'Portable Camp Tin' : options.potName,
    quality,
    yieldCount,
    buffMagnitudePct,
    bonusAffix,
    ingredientSaved,
    volatile,
  };
}
