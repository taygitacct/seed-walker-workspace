import { useMemo, useState } from 'react';
import {
  BODY_PART_SPECS,
  EXPANDED_GEAR_SLOTS,
  GAP_AUDIT_ROWS,
  REFERENCE_TABS,
  SAMPLE_CHARMS,
  SAMPLE_RINGS,
  SAMPLE_TRINKETS,
  SOCKET_SHAPES,
  type BodyPartId,
  type ImplantTier,
  type ReferencePillar,
  type SocketShape,
} from '../data/gearImplantData';
import {
  evaluateImplantLoad,
  evaluateRingLoadout,
  evaluateSocketGem,
  evaluateTrinkets,
} from '../lib/gearImplantRules';

interface GearImplantsSectionProps {
  onOpenDocument: (docId: string) => void;
}

const DEFAULT_IMPLANTS: Partial<Record<BodyPartId, ImplantTier>> = {
  brain: 'grafted',
  eyes: 'grafted',
  heart: 'grafted',
  hands: 'grafted',
  feet: 'grafted',
};

const TIER_OPTIONS: { id: ImplantTier; label: string }[] = [
  { id: 'none', label: 'Empty' },
  { id: 'grafted', label: 'Grafted' },
  { id: 'tuned', label: 'Tuned' },
  { id: 'sovereign', label: 'Sovereign' },
];

export function GearImplantsSection({ onOpenDocument }: GearImplantsSectionProps) {
  const [pillarFilter, setPillarFilter] = useState<'all' | ReferencePillar>('all');

  const [ringIds, setRingIds] = useState<Record<'L1' | 'L2' | 'R1' | 'R2', string>>({
    L1: 'sun-signet',
    L2: 'delver-band',
    R1: 'weir-seal',
    R2: 'luck-knot',
  });
  const [trinket1Id, setTrinket1Id] = useState('t-bell');
  const [trinket2Id, setTrinket2Id] = useState('t-compass');
  const [charmId, setCharmId] = useState('c-chalk');

  const [socketShape, setSocketShape] = useState<SocketShape>('diamond');
  const [gemShape, setGemShape] = useState<Exclude<SocketShape, 'prism'>>('diamond');

  const [seedLoop, setSeedLoop] = useState(2);
  const [selectedPartId, setSelectedPartId] = useState<BodyPartId>('brain');
  const [implants, setImplants] = useState<Partial<Record<BodyPartId, ImplantTier>>>(
    DEFAULT_IMPLANTS
  );

  const visibleGaps = useMemo(() => {
    if (pillarFilter === 'all') return GAP_AUDIT_ROWS;
    return GAP_AUDIT_ROWS.filter((row) => row.pillar === pillarFilter);
  }, [pillarFilter]);

  const findRing = (id: string) => SAMPLE_RINGS.find((r) => r.id === id) ?? null;
  const ringEval = useMemo(
    () =>
      evaluateRingLoadout({
        L1: findRing(ringIds.L1),
        L2: findRing(ringIds.L2),
        R1: findRing(ringIds.R1),
        R2: findRing(ringIds.R2),
      }),
    [ringIds]
  );

  const trinketEval = useMemo(
    () =>
      evaluateTrinkets(
        SAMPLE_TRINKETS.find((t) => t.id === trinket1Id) ?? null,
        SAMPLE_TRINKETS.find((t) => t.id === trinket2Id) ?? null
      ),
    [trinket1Id, trinket2Id]
  );

  const selectedCharm = SAMPLE_CHARMS.find((c) => c.id === charmId) ?? SAMPLE_CHARMS[0];
  const hasChalkWard = selectedCharm.id === 'c-chalk';

  const socketEval = useMemo(
    () => evaluateSocketGem(socketShape, gemShape, 10),
    [socketShape, gemShape]
  );

  const loadEval = useMemo(
    () => evaluateImplantLoad(implants, seedLoop, hasChalkWard),
    [implants, seedLoop, hasChalkWard]
  );

  const selectedPart =
    BODY_PART_SPECS.find((p) => p.id === selectedPartId) ?? BODY_PART_SPECS[0];
  const selectedPartTier = implants[selectedPart.id] ?? 'none';

  const setPartTier = (partId: BodyPartId, tier: ImplantTier) => {
    setImplants((prev) => ({ ...prev, [partId]: tier }));
  };

  return (
    <section
      id="gear-implants-heading"
      className="space-y-8 scroll-mt-20 border-t border-slate-200 pt-10"
      aria-labelledby="gear-implants-title"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2
            id="gear-implants-title"
            className="font-display text-xl font-bold text-slate-900"
          >
            Act I Gap Audit, Expanded Gear Slots &amp; 11-Part Body Implants
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 max-w-3xl">
            Comparison against AQ3D, Terraria, WoW, Minecraft, Ready Player One &amp; Free Guy,
            plus the 14+2 slot equipment architecture, gear socketing, and 11 anatomical implants.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenDocument('gear-implants')}
          className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
        >
          Open gear slots &amp; implants spec
        </button>
      </div>

      {/* 1. Act I Gap Audit */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Act I Gap Audit vs. Reference Pillars
            </h3>
            <p className="text-xs text-slate-600">
              High-impact mechanics missing today that fit naturally inside Act I towns and wilds.
            </p>
          </div>
          <div
            role="group"
            aria-label="Filter gap audit by reference"
            className="inline-flex flex-wrap items-center gap-0.5 rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start"
          >
            {REFERENCE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPillarFilter(tab.id)}
                aria-pressed={pillarFilter === tab.id}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  pillarFilter === tab.id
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
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Reference</th>
                <th className="px-4 py-3">Already covered</th>
                <th className="px-4 py-3">Missing in Act I</th>
                <th className="px-4 py-3">Recommended addition</th>
                <th className="px-4 py-3 whitespace-nowrap">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleGaps.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 align-top font-semibold text-slate-900 whitespace-nowrap">
                    {row.pillarLabel}
                  </td>
                  <td className="px-4 py-3 align-top text-slate-600 leading-relaxed">
                    {row.alreadyHave}
                  </td>
                  <td className="px-4 py-3 align-top text-slate-700 leading-relaxed">
                    {row.missingInAct1}
                  </td>
                  <td className="px-4 py-3 align-top font-medium text-slate-900 leading-relaxed">
                    {row.recommendation}
                  </td>
                  <td className="px-4 py-3 align-top whitespace-nowrap font-medium text-amber-800">
                    {row.priority}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Expanded Gear Slots Table + Interactive Rules Tester */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Expanded Gear Architecture (6 Armor + 2 Weapons + 8 Jewelry)
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            All 16 equipped slots carry across Seed Migration at zero backpack cost. Jewelry never
            loses combat durability; spare rings, trinkets, and loose gems take pack slots.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                <th className="px-4 py-2.5 whitespace-nowrap">Slot</th>
                <th className="px-4 py-2.5 whitespace-nowrap">Group</th>
                <th className="px-4 py-2.5 whitespace-nowrap">Sprite visibility</th>
                <th className="px-4 py-2.5 whitespace-nowrap">Sockets</th>
                <th className="px-4 py-2.5">Primary stat &amp; rule identity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {EXPANDED_GEAR_SLOTS.map((slot) => (
                <tr key={slot.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-2.5 font-medium text-slate-900 whitespace-nowrap">
                    {slot.label}
                  </td>
                  <td className="px-4 py-2.5 capitalize text-slate-600 whitespace-nowrap">
                    {slot.group}
                  </td>
                  <td className="px-4 py-2.5 text-slate-600 whitespace-nowrap">
                    {slot.visibleOnSprite}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-slate-700 whitespace-nowrap">
                    {slot.sockets}
                  </td>
                  <td className="px-4 py-2.5 text-slate-700 leading-relaxed">
                    {slot.primaryIdentity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Interactive Ring Polarity / Trinket / Charm Simulator */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Interactive Accessory Rules Tester (4 Rings, 2 Trinkets &amp; Charm)
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Left Hand = Action polarity (100%), Right Hand = Guard polarity (100%); mismatched
                hands drop to 80%, matching Left+Right sets unlock a Cross-Pair Echo.
              </p>
            </div>
            {ringEval.hasCrossPairEcho && (
              <span className="text-xs font-semibold text-amber-800">
                Cross-Pair Echo active ({ringEval.crossPairSetId})
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {(['L1', 'L2', 'R1', 'R2'] as const).map((slotKey) => {
              const isLeft = slotKey.startsWith('L');
              const evaluated = ringEval.slotPotencies.find((r) => r.slot === slotKey);
              return (
                <div key={slotKey} className="space-y-1.5">
                  <label
                    htmlFor={`ring-${slotKey}`}
                    className="block text-xs font-medium text-slate-700"
                  >
                    {isLeft ? `Left Ring ${slotKey[1]} (Action)` : `Right Ring ${slotKey[1]} (Guard)`}
                  </label>
                  <select
                    id={`ring-${slotKey}`}
                    value={ringIds[slotKey]}
                    onChange={(e) =>
                      setRingIds((prev) => ({ ...prev, [slotKey]: e.target.value }))
                    }
                    className="w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
                  >
                    {SAMPLE_RINGS.map((ring) => (
                      <option key={ring.id} value={ring.id}>
                        {ring.name} ({ring.polarity === 'action' ? 'Action' : 'Guard'})
                      </option>
                    ))}
                  </select>
                  {evaluated && (
                    <p
                      className={`text-[11px] leading-snug ${
                        evaluated.polarityMatch ? 'text-slate-600' : 'text-amber-800'
                      }`}
                    >
                      +{evaluated.effectiveValue} {evaluated.ring.statLabel} (
                      {evaluated.polarityMatch ? '100% hand fit' : '80% off-hand'})
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {ringEval.duplicateUniqueNames.length > 0 && (
            <p className="text-xs font-medium text-red-700">
              Unique-Equipped conflict: cannot wear duplicate{' '}
              {ringEval.duplicateUniqueNames.join(', ')}.
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-200 pt-4">
            <div className="space-y-1.5">
              <label
                htmlFor="trinket-1"
                className="block text-xs font-medium text-slate-700"
              >
                Trinket 1
              </label>
              <select
                id="trinket-1"
                value={trinket1Id}
                onChange={(e) => setTrinket1Id(e.target.value)}
                className="w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
              >
                {SAMPLE_TRINKETS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.mode})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="trinket-2"
                className="block text-xs font-medium text-slate-700"
              >
                Trinket 2
              </label>
              <select
                id="trinket-2"
                value={trinket2Id}
                onChange={(e) => setTrinket2Id(e.target.value)}
                className="w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
              >
                {SAMPLE_TRINKETS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.mode})
                  </option>
                ))}
              </select>
              <p
                className={`text-[11px] leading-snug ${
                  trinketEval.duplicateUnique || trinketEval.sharesGlobalLockout
                    ? 'text-amber-800 font-medium'
                    : 'text-slate-600'
                }`}
              >
                {trinketEval.summary}
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="charm-slot"
                className="block text-xs font-medium text-slate-700"
              >
                Charm Slot (Rule-Bender Only)
              </label>
              <select
                id="charm-slot"
                value={charmId}
                onChange={(e) => setCharmId(e.target.value)}
                className="w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
              >
                {SAMPLE_CHARMS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-600 leading-snug">
                {selectedCharm.ruleTwist}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Gear Socketing + 11-Part Body Implant Lab */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Socket Polarity Box */}
        <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Gear Socketing &amp; Colorblind-Safe Shapes
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Town bench unsockets cleanly; wilds swaps return the old gem to your pack (never shatter).
            </p>
          </div>

          <ul className="divide-y divide-slate-100 border-t border-b border-slate-200 text-xs">
            {SOCKET_SHAPES.map((s) => (
              <li key={s.id} className="py-2 flex items-start justify-between gap-3">
                <div>
                  <span className={`font-mono mr-1.5 ${s.colorClass}`} aria-hidden="true">
                    {s.shapeGlyph}
                  </span>
                  <span className="font-medium text-slate-900">{s.label}</span>
                  <p className="text-slate-500 mt-0.5">{s.examples}</p>
                </div>
                <span className="text-slate-600 text-right shrink-0">{s.bestFor}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="socket-shape"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Item Socket
              </label>
              <select
                id="socket-shape"
                value={socketShape}
                onChange={(e) => setSocketShape(e.target.value as SocketShape)}
                className="w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
              >
                {SOCKET_SHAPES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shapeGlyph} {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="gem-shape"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Slotted Gem (Base +10)
              </label>
              <select
                id="gem-shape"
                value={gemShape}
                onChange={(e) =>
                  setGemShape(e.target.value as Exclude<SocketShape, 'prism'>)
                }
                className="w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
              >
                {SOCKET_SHAPES.filter((s) => s.id !== 'prism').map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shapeGlyph} {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3 flex items-baseline justify-between gap-2 text-xs">
            <span className="text-slate-600">{socketEval.note}</span>
            <span className="font-mono font-semibold text-slate-900 whitespace-nowrap tabular-nums">
              +{socketEval.effectiveValue} ({Math.round(socketEval.multiplier * 100)}%)
            </span>
          </div>

          <div className="border-t border-slate-200 pt-3 space-y-2 text-xs text-slate-600">
            <p>
              <span className="font-semibold text-slate-900">Town vs. Wilds:</span>{' '}
              Unsocketing at Bram / Bridget / UNIT-88 is lossless; swapping in the wilds returns the old gem to your pack (blocked safely if full).
            </p>
            <p>
              <span className="font-semibold text-slate-900">3-to-1 Merging:</span>{' '}
              Combine three matching Chipped gems at the bench into Cut, Flawless, or Prism-Cut tiers.
            </p>
            <p>
              <span className="font-semibold text-slate-900">Runic Pairings:</span>{' '}
              Specific sequences like ◆ + ⬢ unlock bonus traits (e.g., <span className="italic">Bell-Ringer</span> refunds extra Chrono-Charge on interrupts).
            </p>
          </div>
        </div>

        {/* 11-Part Body Implant Lab */}
        <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-slate-900">
                11-Part Body Implant Lab (Geode-Grafts → Cyber → Quantum)
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Pick any anatomical slot to install upgrades and watch your Resonance Load vs.
                Architect signal risk.
              </p>
            </div>
            <div className="sm:text-right shrink-0">
              <div className="text-[11px] text-slate-500 whitespace-nowrap">
                Resonance Load{hasChalkWard ? ' (+3 Ward)' : ''}
              </div>
              <div
                className={`font-mono text-base font-semibold tabular-nums whitespace-nowrap ${
                  loadEval.status === 'beacon'
                    ? 'text-red-700'
                    : loadEval.status === 'hum'
                    ? 'text-amber-800'
                    : 'text-slate-900'
                }`}
              >
                {loadEval.totalLoad} / {loadEval.budget} ({loadEval.ratioPct}%)
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <div className="flex justify-between text-xs text-slate-600 mb-1">
                <label htmlFor="implant-loop-slider">Seed Loop (Expands Budget)</label>
                <span className="font-mono text-slate-900 tabular-nums">Loop {seedLoop}</span>
              </div>
              <input
                id="implant-loop-slider"
                type="range"
                min={1}
                max={20}
                value={seedLoop}
                onChange={(e) => setSeedLoop(Number(e.target.value))}
                className="w-full accent-slate-900 cursor-pointer"
              />
            </div>
            <p
              className={`text-xs leading-snug ${
                loadEval.status === 'beacon'
                  ? 'text-red-700 font-medium'
                  : loadEval.status === 'hum'
                  ? 'text-amber-800'
                  : 'text-slate-600'
              }`}
            >
              {loadEval.riskNote}
            </p>
          </div>

          <div
            role="group"
            aria-label="Select anatomical implant slot"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2"
          >
            {BODY_PART_SPECS.map((part) => {
              const tier = implants[part.id] ?? 'none';
              const active = selectedPartId === part.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  aria-pressed={active}
                  className={`rounded border px-3 py-2 text-left transition-colors ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-semibold">{part.label}</div>
                  <div
                    className={`text-[11px] capitalize mt-0.5 ${
                      active ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {tier === 'none' ? 'Empty' : `${tier} · ${part.loadByTier[tier]} load`}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-slate-900">
                  {selectedPart.label} — {selectedPart.act1Theme}
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Lever: <span className="font-medium text-slate-800">{selectedPart.lever}</span>.{' '}
                  {selectedPart.effect}
                </p>
              </div>
              <span className="text-xs font-mono text-slate-700 whitespace-nowrap">
                {selectedPartTier === 'none'
                  ? 'No implant installed'
                  : selectedPart.potencyLabel[selectedPartTier]}
              </span>
            </div>

            <div
              role="group"
              aria-label={`Set ${selectedPart.label} implant tier`}
              className="inline-flex flex-wrap items-center rounded-md border border-slate-200 bg-slate-100 p-0.5"
            >
              {TIER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPartTier(selectedPart.id, opt.id)}
                  aria-pressed={selectedPartTier === opt.id}
                  className={`rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    selectedPartTier === opt.id
                      ? 'bg-white text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                  {opt.id !== 'none' ? ` (${selectedPart.loadByTier[opt.id]})` : ''}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
