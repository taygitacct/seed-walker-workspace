import { useMemo, useState } from 'react';
import {
  ANTI_SUPERMAN_PILLARS,
  TARGETING_MODES,
  WEAPON_FAMILIES,
} from '../data/combatData';
import {
  computeMasteryScaling,
  simulateCombatBalance,
  type GateDifficulty,
} from '../lib/combatScaling';

interface CombatSystemSectionProps {
  onOpenDocument: (docId: string) => void;
}

const CHART_WIDTH = 560;
const CHART_HEIGHT = 180;
const PAD_L = 42;
const PAD_R = 16;
const PAD_T = 16;
const PAD_B = 28;
const PLOT_W = CHART_WIDTH - PAD_L - PAD_R;
const PLOT_H = CHART_HEIGHT - PAD_T - PAD_B;
const MAX_X_LEVEL = 300;
const MAX_Y_MULT = 5.0; // visual cap for clean comparison; linear rockets off the top

function toX(level: number): number {
  return PAD_L + (Math.min(MAX_X_LEVEL, Math.max(1, level)) / MAX_X_LEVEL) * PLOT_W;
}

function toY(mult: number): number {
  const clamped = Math.min(MAX_Y_MULT, Math.max(0.8, mult));
  return PAD_T + PLOT_H - ((clamped - 0.8) / (MAX_Y_MULT - 0.8)) * PLOT_H;
}

function buildCurvePath(points: { x: number; y: number }[]): string {
  return points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
}

export function CombatSystemSection({ onOpenDocument }: CombatSystemSectionProps) {
  const [targetingId, setTargetingId] = useState<'soft-lock' | 'action-aim'>('soft-lock');
  const [masteryLevel, setMasteryLevel] = useState(50);
  const [seedLoop, setSeedLoop] = useState(12);
  const [difficulty, setDifficulty] = useState<GateDifficulty>('standard');

  const activeTargeting =
    TARGETING_MODES.find((mode) => mode.id === targetingId) ?? TARGETING_MODES[0];

  const balance = useMemo(
    () => simulateCombatBalance(masteryLevel, seedLoop, 2, difficulty),
    [masteryLevel, seedLoop, difficulty]
  );

  const chartPaths = useMemo(() => {
    const levels: number[] = [];
    for (let lv = 1; lv <= MAX_X_LEVEL; lv += 6) levels.push(lv);
    if (levels[levels.length - 1] !== MAX_X_LEVEL) levels.push(MAX_X_LEVEL);

    const masteryPts = levels.map((lv) => ({
      x: toX(lv),
      y: toY(computeMasteryScaling(lv).rawMultiplier),
    }));

    const linearPts = levels.map((lv) => ({
      x: toX(lv),
      y: toY(1 + (lv * 12) / 100),
    }));

    // Map loop 1..40 roughly across mastery axis for side-by-side threat pacing reference
    const threatPts = levels.map((lv) => {
      const equivLoop = 1 + (lv / MAX_X_LEVEL) * 39;
      const snapshot = simulateCombatBalance(lv, equivLoop, 2, difficulty);
      return {
        x: toX(lv),
        y: toY(snapshot.enemy.threatMultiplier),
      };
    });

    return {
      masteryPath: buildCurvePath(masteryPts),
      linearPath: buildCurvePath(linearPts),
      threatPath: buildCurvePath(threatPts),
    };
  }, [difficulty]);

  const feelColor =
    balance.feelLabel === 'Demanding'
      ? 'text-amber-800'
      : balance.feelLabel === 'Balanced'
      ? 'text-emerald-800'
      : balance.feelLabel === 'Crisp Veteran'
      ? 'text-slate-900'
      : 'text-red-700';

  return (
    <section
      className="space-y-6 scroll-mt-20"
      aria-labelledby="combat-mastery-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2
            id="combat-mastery-heading"
            className="font-display text-xl font-bold text-slate-900"
          >
            Combat, Chrono-Pause &amp; Unlimited Mastery Scaling
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
            Snappy real-time AQ3D core paired with an optional Chrono-Pause tactical beat,
            dual targeting modes, and unlimited weapon mastery tuned against the Superman effect.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenDocument('combat-mastery')}
          className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
        >
          Open combat spec
        </button>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Targeting Mode (Player Choice)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Same loot tables and mastery XP in both modes—switch anytime.
            </p>
          </div>
          <div
            role="group"
            aria-label="Preview combat targeting mode"
            className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start shrink-0"
          >
            {TARGETING_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setTargetingId(mode.id)}
                aria-pressed={targetingId === mode.id}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  targetingId === mode.id
                    ? 'bg-white text-slate-900'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mode.id === 'soft-lock' ? 'AQ3D Lock-On (Default)' : 'Action Aim (Optional)'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          <div className="space-y-1">
            <div className="font-semibold text-slate-900">
              {activeTargeting.label}{' '}
              <span className="font-normal text-slate-500">· {activeTargeting.badge}</span>
            </div>
            <p className="text-slate-600 leading-relaxed">{activeTargeting.summary}</p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-slate-900">Why it shines</div>
            <p className="text-slate-600 leading-relaxed">{activeTargeting.strengths}</p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-slate-900">Chrono-Pause Beat (Optional)</div>
            <p className="text-slate-600 leading-relaxed">
              Spend Chrono-Charge to freeze/slow time, queue 2–4 chained skills or Era-Shifts,
              and command P.I.P. directly. Never required for trash packs.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Anti-Superman Scaling Lab (Unlimited Mastery vs. Loop Threat)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Slide Mastery Level and Seed Loop to verify how logarithmic scaling rewards endless replays without trivializing dungeons.
            </p>
          </div>
          <span className={`text-xs font-semibold ${feelColor}`}>
            Feel: {balance.feelLabel} ({balance.effectiveRatio.toFixed(2)}× ratio)
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="mastery-level-slider" className="font-medium text-slate-700">
                  Weapon Mastery Level (No Cap)
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  Lv. {balance.mastery.level} · {balance.mastery.prestigeTier}
                </span>
              </div>
              <input
                id="mastery-level-slider"
                type="range"
                min={1}
                max={300}
                value={masteryLevel}
                onChange={(e) => setMasteryLevel(Number(e.target.value))}
                className="w-full accent-slate-900 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="seed-loop-slider" className="font-medium text-slate-700">
                  Seed Loop Count
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  Loop {balance.enemy.loop}
                </span>
              </div>
              <input
                id="seed-loop-slider"
                type="range"
                min={1}
                max={40}
                value={seedLoop}
                onChange={(e) => setSeedLoop(Number(e.target.value))}
                className="w-full accent-slate-900 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-slate-700">Gate Difficulty</div>
              <div
                role="group"
                aria-label="Select dungeon gate difficulty"
                className="inline-flex flex-wrap items-center rounded-md border border-slate-200 bg-slate-100 p-0.5"
              >
                {(
                  [
                    { id: 'standard', label: 'Standard' },
                    { id: 'veteran', label: 'Veteran' },
                    { id: 'abyssal', label: 'Abyssal' },
                    { id: 'apex', label: 'Apex' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDifficulty(opt.id)}
                    aria-pressed={difficulty === opt.id}
                    className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      difficulty === opt.id
                        ? 'bg-white text-slate-900'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 text-xs">
              <div>
                <div className="text-slate-500">Sub-Linear Power</div>
                <div className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  +{balance.mastery.rawBonusPct}%
                </div>
                <div className="text-[11px] text-slate-500 tabular-nums">
                  vs. +{balance.mastery.linearSupermanBonusPct}% linear
                </div>
              </div>
              <div>
                <div className="text-slate-500">Enemy Loop Threat</div>
                <div className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {balance.enemy.threatMultiplier.toFixed(2)}×
                </div>
                <div className="text-[11px] text-slate-500 leading-snug">
                  {balance.enemy.behaviorTier}
                </div>
              </div>
              <div>
                <div className="text-slate-500">Chrono-Pause Queue</div>
                <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {balance.mastery.queueSlots} slots · {balance.mastery.chronoRefundPct}% refund
                </div>
              </div>
              <div>
                <div className="text-slate-500">Horizontal Perks</div>
                <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {balance.mastery.horizontalPerksUnlocked} active traits
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2">
            <svg
              viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
              className="w-full h-auto rounded-md border border-slate-200 bg-slate-50/70"
              role="img"
              aria-label="Comparison chart of sub-linear mastery scaling versus loop threat and naive linear scaling"
            >
              {[1, 2, 3, 4, 5].map((tick) => (
                <g key={tick}>
                  <line
                    x1={PAD_L}
                    y1={toY(tick)}
                    x2={CHART_WIDTH - PAD_R}
                    y2={toY(tick)}
                    stroke="#e2e8f0"
                    strokeWidth={1}
                  />
                  <text
                    x={PAD_L - 8}
                    y={toY(tick) + 4}
                    textAnchor="end"
                    fontSize={10}
                    fill="#64748b"
                    fontFamily="ui-monospace, monospace"
                  >
                    {tick}×
                  </text>
                </g>
              ))}
              {[1, 100, 200, 300].map((lv) => (
                <text
                  key={lv}
                  x={toX(lv)}
                  y={CHART_HEIGHT - 8}
                  textAnchor={lv === 1 ? 'start' : lv === 300 ? 'end' : 'middle'}
                  fontSize={10}
                  fill="#64748b"
                  fontFamily="ui-monospace, monospace"
                >
                  Lv.{lv}
                </text>
              ))}
              <path
                d={chartPaths.linearPath}
                fill="none"
                stroke="#b91c1c"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                opacity={0.65}
              />
              <path
                d={chartPaths.threatPath}
                fill="none"
                stroke="#047857"
                strokeWidth={2}
                strokeDasharray="6 3"
              />
              <path
                d={chartPaths.masteryPath}
                fill="none"
                stroke="#0f172a"
                strokeWidth={2.5}
              />
              <circle
                cx={toX(balance.mastery.level)}
                cy={toY(balance.mastery.rawMultiplier)}
                r={4.5}
                fill="#0f172a"
                stroke="#ffffff"
                strokeWidth={2}
              />
            </svg>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-slate-900" aria-hidden="true" />
                Seed-Walker Mastery (no cap)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-700" aria-hidden="true" />
                Matched Loop Threat (Loops 1–40)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dotted border-red-700" aria-hidden="true" />
                Naive Linear &ldquo;Superman&rdquo; Growth (clipped at 5×)
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-200 pt-4 text-xs">
          {ANTI_SUPERMAN_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-1">
              <div className="font-semibold text-slate-900">{pillar.title}</div>
              <p className="text-slate-600 leading-relaxed">{pillar.rule}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Weapon Families &amp; Unlimited Mastery (Gear-as-Class)
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            All Weapon Mastery XP persists permanently across Seeds, and the same 4–6 button hotbar transfers straight into your vehicle forms.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Weapon / Tool Family</th>
                <th className="px-4 py-3">Combat Role &amp; Rhythm</th>
                <th className="px-4 py-3">Mastery Unlock Flavors</th>
                <th className="px-4 py-3 whitespace-nowrap">Vehicle Hotbar Echo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {WEAPON_FAMILIES.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                    {item.family}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {item.role}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 leading-relaxed">
                    {item.masteryPerks}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 whitespace-nowrap">
                    {item.vehicleEcho}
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
