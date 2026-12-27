import { useEffect, useMemo, useState } from 'react';
import { Minus, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { DISPLACED_WEATHER_STATES, ERA_SHIFT_GEAR, FOOD_RECIPES } from '../data/canonData';
import type { ActScope } from '../data/documents';
import {
  CUBE_SPECS,
  MAX_SUBSPACE_STRAPS,
  SAMPLE_PACK_CATALOG,
  calculateBackpackCapacity,
  evaluatePackState,
  formatCountdown,
  type PackItem,
} from '../lib/migrationRules';
import { DungeonItemizationSection } from './DungeonItemizationSection';
import { SoundscapeSection } from './SoundscapeSection';
import { CombatSystemSection } from './CombatSystemSection';
import { CookingHealingSection } from './CookingHealingSection';
import { BuffAuraSection } from './BuffAuraSection';
import { GearImplantsSection } from './GearImplantsSection';
import { HousingPetsSection } from './HousingPetsSection';

interface SystemsViewProps {
  onOpenDocument: (docId: string) => void;
}

const INITIAL_PACK: PackItem[] = [
  { id: 'init-1', ...SAMPLE_PACK_CATALOG[9] },
  { id: 'init-2', ...SAMPLE_PACK_CATALOG[2] },
  { id: 'init-3', ...SAMPLE_PACK_CATALOG[6] },
];

export function SystemsView({ onOpenDocument }: SystemsViewProps) {
  const [straps, setStraps] = useState(0);
  const [pack, setPack] = useState<PackItem[]>(INITIAL_PACK);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [foodFilter, setFoodFilter] = useState<ActScope>('all');

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const capacity = calculateBackpackCapacity(straps);
  const evaluation = useMemo(
    () => evaluatePackState(pack, capacity),
    [pack, capacity]
  );

  const visibleFood = useMemo(() => {
    if (foodFilter === 'all') return FOOD_RECIPES;
    return FOOD_RECIPES.filter((r) => r.act === foodFilter);
  }, [foodFilter]);

  const addItem = (template: Omit<PackItem, 'id'>) => {
    setPack((prev) => [
      ...prev,
      { ...template, id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
    ]);
  };

  const removeItem = (id: string) => {
    setPack((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="mx-auto w-full max-w-[1220px] px-4 py-8 sm:px-6 lg:px-10 space-y-12">
      <header className="border-b border-slate-200 pb-6 space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Systems, Gear & Migration Rules
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          Interactive Seed Migration backpack planner paired with the Era-Shift
          gear catalog and act-by-act food buff recipes from the supplements.
        </p>
      </header>

      <section className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Seed Migration Pack Planner
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Automatic carryover (0 slot cost): 16 equipped slots (6 armor + 2
              weapons + 8 jewelry) + active transmog, 11 body implants, highest
              Vehicle Core, and P.I.P. blueprints.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDocument('loops-inventory')}
            className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
          >
            Read full carryover rules
          </button>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <div className="text-xs text-slate-500">Subspace Straps</div>
                <div className="mt-1 inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStraps((s) => Math.max(0, s - 1))}
                    disabled={straps === 0}
                    aria-label="Decrease subspace straps"
                    className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-6 text-center font-mono text-sm font-semibold tabular-nums">
                    {straps}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setStraps((s) => Math.min(MAX_SUBSPACE_STRAPS, s + 1))
                    }
                    disabled={straps === MAX_SUBSPACE_STRAPS}
                    aria-label="Increase subspace straps"
                    className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500">Active backpack</div>
                <div
                  className={`mt-1 font-mono text-lg font-semibold tabular-nums ${
                    evaluation.isOverCapacity ? 'text-red-700' : 'text-slate-900'
                  }`}
                >
                  {evaluation.usedSlots} / {capacity} slots
                </div>
                {evaluation.isOverCapacity && (
                  <div className="text-xs font-medium text-red-700">
                    Over capacity by {Math.abs(evaluation.remainingSlots)}
                  </div>
                )}
              </div>

              <div>
                <div className="text-xs text-slate-500">Compressed inside cubes</div>
                <div className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {evaluation.totalCompressedItems} items
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs text-slate-500">Migration countdown</div>
                <div
                  className={`font-mono text-lg font-semibold tabular-nums ${
                    secondsLeft <= 15 && secondsLeft > 0
                      ? 'text-red-700'
                      : 'text-slate-900'
                  }`}
                >
                  {formatCountdown(secondsLeft)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (secondsLeft === 0) setSecondsLeft(60);
                  setTimerRunning((r) => !r);
                }}
                className="rounded-md bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap"
              >
                {timerRunning ? 'Pause' : secondsLeft === 0 ? 'Restart' : 'Start timer'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(60);
                }}
                aria-label="Reset countdown timer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  Packed for next Seed
                </h3>
                {pack.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setPack([])}
                    className="text-xs text-slate-500 hover:text-slate-900"
                  >
                    Clear pack
                  </button>
                )}
              </div>

              {pack.length === 0 ? (
                <p className="border-t border-slate-200 pt-4 text-xs text-slate-500">
                  Your active backpack is empty. Add items from the catalog on
                  the right before the gate closes.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100 border-t border-b border-slate-200">
                  {pack.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <div className="min-w-0">
                        <span className="font-medium text-slate-900 truncate block">
                          {item.name}
                        </span>
                        <span className="text-xs text-slate-500 capitalize">
                          {item.kind} · {item.slots} slot
                          {item.compressedCount
                            ? ` · holds ${item.compressedCount}`
                            : ''}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-900 shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  Sample carryover items
                </h3>
                <span className="text-xs text-slate-500 tabular-nums">
                  {SAMPLE_PACK_CATALOG.length} available
                </span>
              </div>
              <ul className="divide-y divide-slate-100 border-t border-b border-slate-200 max-h-[300px] overflow-y-auto pr-1">
                {SAMPLE_PACK_CATALOG.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="text-slate-800 truncate block">
                        {item.name}
                      </span>
                      <span className="text-xs text-slate-500 capitalize">
                        {item.kind}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => addItem(item)}
                      className="rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
                    >
                      Add
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-slate-200 pt-5 text-xs">
            {(Object.keys(CUBE_SPECS) as (keyof typeof CUBE_SPECS)[]).map((tier) => {
              const spec = CUBE_SPECS[tier];
              return (
                <div key={tier} className="space-y-1">
                  <div className="font-semibold text-slate-900">
                    {spec.name}{' '}
                    <span className="font-normal text-slate-500">· {spec.act}</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{spec.rule}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Era-Shift Gear Catalog
          </h2>
          <button
            type="button"
            onClick={() => onOpenDocument('gear-food')}
            className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
          >
            Open gear & food doc
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Gear</th>
                <th className="px-4 py-3 whitespace-nowrap">Slot</th>
                <th className="px-4 py-3 whitespace-nowrap">Unlocked</th>
                <th className="px-4 py-3 whitespace-nowrap">Effect</th>
                <th className="px-4 py-3">World change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ERA_SHIFT_GEAR.map((item) => (
                <tr key={item.name} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                    {item.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap text-xs">
                    {item.slot}
                  </td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap text-xs">
                    {item.act}
                  </td>
                  <td className="px-4 py-3 text-slate-800 whitespace-nowrap text-xs font-medium">
                    {item.effect}
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-xs leading-relaxed">
                    {item.worldChange}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GearImplantsSection onOpenDocument={onOpenDocument} />

      <DungeonItemizationSection onOpenDocument={onOpenDocument} />

      <CombatSystemSection onOpenDocument={onOpenDocument} />

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Displaced Weather System (Loop 2+ Unlock)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Tropical bad weather without the tropical setting—dormant on Loop 1, active starting Loop 2+.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDocument('loops-inventory')}
            className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
          >
            Open weather &amp; loop rules
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Weather state</th>
                <th className="px-4 py-3 whitespace-nowrap">Unlocks</th>
                <th className="px-4 py-3">Visual &amp; audio signature</th>
                <th className="px-4 py-3">Gameplay effect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {DISPLACED_WEATHER_STATES.map((state) => (
                <tr key={state.name} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                    {state.name}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                    {state.unlock}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {state.visual}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 leading-relaxed">
                    {state.effect}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <SoundscapeSection onOpenDocument={onOpenDocument} />

      <CookingHealingSection onOpenDocument={onOpenDocument} />

      <BuffAuraSection onOpenDocument={onOpenDocument} />

      <HousingPetsSection onOpenDocument={onOpenDocument} />

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Food & Stat-Buff Recipes
          </h2>
          <div
            role="group"
            aria-label="Filter recipes by act"
            className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start shrink-0"
          >
            {(
              [
                { id: 'all', label: 'All Acts' },
                { id: 'act1', label: 'Act I' },
                { id: 'act2', label: 'Act II' },
                { id: 'act3', label: 'Act III' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFoodFilter(tab.id)}
                aria-pressed={foodFilter === tab.id}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  foodFilter === tab.id
                    ? 'bg-white text-slate-900'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Meal</th>
                <th className="px-4 py-3 whitespace-nowrap">Act</th>
                <th className="px-4 py-3">Ingredients</th>
                <th className="px-4 py-3">Stat buff</th>
                <th className="px-4 py-3 whitespace-nowrap text-right">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleFood.map((meal) => (
                <tr key={meal.name} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 align-top">
                    <div className="font-medium text-slate-900 whitespace-nowrap">
                      {meal.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {meal.vendor}
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-600 whitespace-nowrap">
                    {meal.actLabel}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-600">
                    {meal.ingredients}
                  </td>
                  <td className="px-4 py-3 align-top text-xs font-medium text-slate-800">
                    {meal.buff}
                  </td>
                  <td className="px-4 py-3 align-top text-xs font-mono text-slate-600 text-right tabular-nums whitespace-nowrap">
                    {meal.duration}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
