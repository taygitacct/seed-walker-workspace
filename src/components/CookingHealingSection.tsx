import { useMemo, useState } from 'react';
import {
  COOKING_CARRYOVER_ROWS,
  COOKING_POTS,
  RESOURCE_POOLS,
  SAMPLE_COOKABLE_RECIPES,
} from '../data/cookingData';
import {
  computeCulinaryMasteryBonus,
  rollCookedMeal,
  type CookedMealRoll,
  type CookingLocation,
  type CookingMethod,
} from '../lib/cookingRng';

interface CookingHealingSectionProps {
  onOpenDocument: (docId: string) => void;
}

const QUALITY_TEXT_CLASS: Record<CookedMealRoll['quality'], string> = {
  Plain: 'text-slate-600',
  Hearty: 'text-emerald-800',
  Vintage: 'text-blue-700',
  Relic: 'text-amber-700',
  Sovereign: 'text-purple-800',
};

export function CookingHealingSection({ onOpenDocument }: CookingHealingSectionProps) {
  const [location, setLocation] = useState<CookingLocation>('town');
  const [method, setMethod] = useState<CookingMethod>('lock_in');
  const [potId, setPotId] = useState<string>(COOKING_POTS[1].id);
  const [recipeName, setRecipeName] = useState<string>(SAMPLE_COOKABLE_RECIPES[0]);
  const [culinaryLevel, setCulinaryLevel] = useState<number>(25);
  const [seedLoop, setSeedLoop] = useState<number>(4);
  const [lastRolls, setLastRolls] = useState<CookedMealRoll[]>(() => {
    const pot = COOKING_POTS[1];
    return [
      rollCookedMeal(SAMPLE_COOKABLE_RECIPES[0], {
        location: 'town',
        method: 'lock_in',
        potBonusScore: pot.bonusScore,
        potExtraYieldChance: pot.extraYieldChance,
        potName: pot.name,
        culinaryLevel: 25,
        seedLoop: 4,
      }, () => 0.72),
    ];
  });

  const activePot = COOKING_POTS.find((p) => p.id === potId) ?? COOKING_POTS[0];
  const mastery = useMemo(() => computeCulinaryMasteryBonus(culinaryLevel), [culinaryLevel]);

  const handleCookSample = () => {
    const roll = rollCookedMeal(recipeName, {
      location,
      method,
      potBonusScore: activePot.bonusScore,
      potExtraYieldChance: activePot.extraYieldChance,
      potName: activePot.name,
      culinaryLevel,
      seedLoop,
    });
    setLastRolls((prev) => [roll, ...prev].slice(0, 3));
  };

  return (
    <section
      className="space-y-6 scroll-mt-20"
      aria-labelledby="healing-cooking-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2
            id="healing-cooking-heading"
            className="font-display text-xl font-bold text-slate-900"
          >
            Healing, 4-Resource Pools &amp; Cooking RNG
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
            HP, Mana, Stamina, and Chrono-Charge stay separated for clean build control.
            Cook fast in the wilds for basic rations—or return to a town kitchen to &ldquo;Lock In&rdquo; full RNG tiers.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenDocument('healing-cooking')}
          className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
        >
          Open healing &amp; cooking spec
        </button>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Separated 4-Resource Architecture
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Four independent pools stop any single perk or affix combo from breaking the whole game economy.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-slate-200 pt-4 text-xs">
          {RESOURCE_POOLS.map((pool) => (
            <div key={pool.id} className="space-y-1">
              <div className="font-semibold text-slate-900">{pool.name}</div>
              <p className="text-slate-700 leading-relaxed">{pool.role}</p>
              <p className="text-slate-500 leading-relaxed">
                <span className="font-medium text-slate-700">Recovery:</span> {pool.recovery}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Interactive Cooking &amp; RNG Meal Lab
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Compare Wilds Campfire (hard-capped at Plain/Hearty, &times;1 yield) against Town Kitchen + &ldquo;Lock In&rdquo; timing rolls.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCookSample}
            className="rounded-md bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Cook sample meal
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-4 text-xs">
            <div className="flex flex-wrap gap-4">
              <div className="space-y-1.5">
                <div className="font-medium text-slate-700">Kitchen Setting</div>
                <div
                  role="group"
                  aria-label="Select cooking location"
                  className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setLocation('wilds')}
                    aria-pressed={location === 'wilds'}
                    className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      location === 'wilds' ? 'bg-white text-slate-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Wilds Campfire
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocation('town')}
                    aria-pressed={location === 'town'}
                    className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      location === 'town' ? 'bg-white text-slate-900' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Town Kitchen
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="font-medium text-slate-700">Cooking Method</div>
                <div
                  role="group"
                  aria-label="Select cooking method"
                  className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setMethod('cool')}
                    aria-pressed={location === 'wilds' || method === 'cool'}
                    className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      location === 'wilds' || method === 'cool'
                        ? 'bg-white text-slate-900'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Let It Cool
                  </button>
                  <button
                    type="button"
                    disabled={location === 'wilds'}
                    onClick={() => setMethod('lock_in')}
                    aria-pressed={location === 'town' && method === 'lock_in'}
                    className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap disabled:opacity-40 ${
                      location === 'town' && method === 'lock_in'
                        ? 'bg-white text-slate-900'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Lock In (Town)
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="cooking-recipe-select" className="font-medium text-slate-700 block">
                  Known Recipe (Persists)
                </label>
                <select
                  id="cooking-recipe-select"
                  value={recipeName}
                  onChange={(e) => setRecipeName(e.target.value)}
                  className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                >
                  {SAMPLE_COOKABLE_RECIPES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="cooking-pot-select" className="font-medium text-slate-700 block">
                  Cooking Pot (Pack to Keep)
                </label>
                <select
                  id="cooking-pot-select"
                  value={potId}
                  disabled={location === 'wilds'}
                  onChange={(e) => setPotId(e.target.value)}
                  className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 disabled:opacity-50"
                >
                  {COOKING_POTS.map((pot) => (
                    <option key={pot.id} value={pot.id}>
                      {pot.name} ({pot.tierLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="culinary-level-slider" className="font-medium text-slate-700">
                    Culinary Mastery
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    Lv. {mastery.level} (+{mastery.potencyBonusPct}%)
                  </span>
                </div>
                <input
                  id="culinary-level-slider"
                  type="range"
                  min={1}
                  max={200}
                  value={culinaryLevel}
                  onChange={(e) => setCulinaryLevel(Number(e.target.value))}
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="cooking-loop-slider" className="font-medium text-slate-700">
                    Seed Loop
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    Loop {seedLoop}
                  </span>
                </div>
                <input
                  id="cooking-loop-slider"
                  type="range"
                  min={1}
                  max={30}
                  value={seedLoop}
                  onChange={(e) => setSeedLoop(Number(e.target.value))}
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-2">
            <div className="text-xs font-semibold text-slate-900">
              Recent Cooked Rolls
            </div>
            <ul className="divide-y divide-slate-200 border border-slate-200 rounded-md bg-slate-50/60">
              {lastRolls.map((roll, idx) => (
                <li key={`${roll.recipeName}-${idx}-${roll.buffMagnitudePct}`} className="p-3 text-xs space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      <span className={QUALITY_TEXT_CLASS[roll.quality]}>{roll.quality}</span>{' '}
                      {roll.recipeName} &times;{roll.yieldCount}
                    </span>
                    <span className="font-mono text-slate-700 tabular-nums">
                      {roll.buffMagnitudePct}% buff potency
                    </span>
                  </div>
                  <div className="text-slate-600">
                    {roll.location === 'wilds' ? 'Wilds Campfire · Let It Cool' : `Town Kitchen · ${roll.method === 'lock_in' ? 'Lock In' : 'Let It Cool'}`} &middot; {roll.potName}
                    {roll.ingredientSaved ? ' · Rare ingredient saved' : ''}
                  </div>
                  {roll.bonusAffix && (
                    <div className={roll.volatile ? 'font-medium text-red-700' : 'font-medium text-slate-800'}>
                      RNG trait: {roll.bonusAffix}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Carryover &amp; Living Town Scaling
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Player knowledge stays across Seeds, materials &amp; pots drive escape-countdown choices, and towns evolve alongside your Loop progress.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">System / Item</th>
                <th className="px-4 py-3 whitespace-nowrap">Seed Migration Rule</th>
                <th className="px-4 py-3">Scaling &amp; Gameplay Effect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COOKING_CARRYOVER_ROWS.map((row) => (
                <tr key={row.category} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                    {row.category}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 whitespace-nowrap">
                    {row.persists}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {row.scalingRule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
