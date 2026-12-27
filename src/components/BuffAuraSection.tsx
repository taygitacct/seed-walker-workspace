import { useState } from 'react';
import {
  BUFF_SYSTEM_MAPPINGS,
  BUFF_VISUAL_TIERS,
  FOOD_VFX_EXAMPLES,
  STAT_FAMILY_LEXICON,
  type StatFamilyVfx,
} from '../data/buffVfxData';

interface BuffAuraSectionProps {
  onOpenDocument: (docId: string) => void;
}

const PREVIEW_TIERS = [
  { id: 1, label: 'Plain / Hearty', badge: 'Tier 1 · Icon Only' },
  { id: 2, label: 'Vintage', badge: 'Tier 2 · Rim + Motes' },
  { id: 3, label: 'Relic', badge: 'Tier 3 · Foot Decal' },
  { id: 4, label: 'Sovereign', badge: 'Tier 4 · Full Aura' },
  { id: 5, label: 'Unbound / L10+', badge: 'Tier 5 · Ascendant Halo' },
] as const;

function StatShapeGlyph({
  familyId,
  color,
}: {
  familyId: StatFamilyVfx['id'];
  color: string;
}) {
  switch (familyId) {
    case 'mining_armor':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <polygon points="12,3 21,12 12,21 3,12" fill="none" stroke={color} strokeWidth="2" />
        </svg>
      );
    case 'offense':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M5 17L12 5l7 12-7-3-7 3Z" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'mobility':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M6 7l5 5-5 5M13 7l5 5-5 5" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'utility':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="none" stroke={color} strokeWidth="2" />
        </svg>
      );
    case 'chrono':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="9" r="4.5" fill="none" stroke={color} strokeWidth="1.8" />
          <circle cx="8.5" cy="14.5" r="4.5" fill="none" stroke={color} strokeWidth="1.8" />
          <circle cx="15.5" cy="14.5" r="4.5" fill="none" stroke={color} strokeWidth="1.8" />
        </svg>
      );
    case 'volatile':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <polygon points="12,2 21,7 19,17 12,22 5,17 3,7" fill="none" stroke={color} strokeWidth="2" strokeDasharray="3 1.5" />
          <path d="M13 7l-3 5h4l-2 5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'countess':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="13" r="6.5" fill="none" stroke={color} strokeWidth="2" />
          <path d="M7 7l2.5 2L12 5l2.5 4L17 7" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="8" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="12" cy="12" r="2.5" fill={color} />
        </svg>
      );
  }
}

export function BuffAuraSection({ onOpenDocument }: BuffAuraSectionProps) {
  const [previewTier, setPreviewTier] = useState<number>(3);
  const [familyId, setFamilyId] = useState<StatFamilyVfx['id']>('mining_armor');
  const [telegraphActive, setTelegraphActive] = useState<boolean>(false);

  const family =
    STAT_FAMILY_LEXICON.find((f) => f.id === familyId) ?? STAT_FAMILY_LEXICON[0];
  const tierMeta =
    BUFF_VISUAL_TIERS.find((t) => t.id === previewTier) ?? BUFF_VISUAL_TIERS[3];
  const auraOpacity = telegraphActive ? 0.35 : 1;

  return (
    <section
      className="space-y-6 scroll-mt-20"
      aria-labelledby="buff-aura-vfx-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2
            id="buff-aura-vfx-heading"
            className="font-display text-xl font-bold text-slate-900"
          >
            Buff, Food &amp; Aura VFX Hierarchy
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
            Icon-first, aura-earned readability template (informed by FFXIV, Terraria, Monster Hunter, Elden Ring &amp; ARPGs).
            Hard-capped at max 2 world aura layers so boss telegraphs always win.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenDocument('buff-aura-vfx')}
          className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
        >
          Open buff VFX blueprint
        </button>
      </div>

      {/* Interactive Layer Previewer */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Interactive Visual Escalation Preview
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Switch buff tier and stat family—or simulate a boss red-ring telegraph to see automatic 35% aura ducking.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setTelegraphActive((v) => !v)}
            aria-pressed={telegraphActive}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              telegraphActive
                ? 'border-red-600 bg-red-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
            }`}
          >
            {telegraphActive ? 'Boss telegraph ON (dim 35%)' : 'Simulate boss telegraph'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-4 text-xs">
            <div className="space-y-1.5">
              <div className="font-medium text-slate-700">Buff Potency / Quality Tier</div>
              <div
                role="group"
                aria-label="Select buff visual tier"
                className="flex flex-wrap gap-1.5"
              >
                {PREVIEW_TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPreviewTier(t.id)}
                    aria-pressed={previewTier === t.id}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      previewTier === t.id
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    T{t.id} · {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-medium text-slate-700">Stat Family (Color + Shape + Motion)</div>
              <div
                role="group"
                aria-label="Select buff stat family"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
              >
                {STAT_FAMILY_LEXICON.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFamilyId(item.id)}
                    aria-pressed={familyId === item.id}
                    className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-left transition-colors ${
                      familyId === item.id
                        ? 'border-slate-900 bg-slate-100 text-slate-900 font-semibold'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <StatShapeGlyph familyId={item.id} color={item.colorHex} />
                    <span className="truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-slate-200 pt-4">
              <div>
                <dt className="text-slate-500">World VFX Rule</dt>
                <dd className="font-medium text-slate-900 mt-0.5 leading-snug">
                  {tierMeta.worldVfx}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">HUD Track Rule</dt>
                <dd className="font-medium text-slate-900 mt-0.5 leading-snug">
                  {tierMeta.hudRule}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Motion Language</dt>
                <dd className="text-slate-800 mt-0.5 leading-snug">
                  {family.motion} · <span className="font-medium">{family.iconShape}</span>
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Era Flavor Shift</dt>
                <dd className="text-slate-800 mt-0.5 leading-snug">{family.eraSwap}</dd>
              </div>
            </dl>
          </div>

          {/* Stylized Live Silhouette & HUD Preview */}
          <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-slate-950 p-4 flex flex-col justify-between min-h-[240px] relative overflow-hidden">
            {/* Corner HUD Buff Track preview */}
            <div className="flex items-start justify-between gap-2 z-10">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                {previewTier >= 5
                  ? 'Center-Lower Emblem'
                  : previewTier === 4
                    ? 'Dynamic / Highlight Track'
                    : 'Long-Term Corner Track'}
              </div>
              <div
                className="flex items-center gap-1.5 rounded border bg-slate-900/90 px-2 py-1"
                style={{
                  borderColor:
                    previewTier >= 4 ? family.colorHex : previewTier === 3 ? '#f59e0b' : '#475569',
                }}
              >
                <StatShapeGlyph familyId={family.id} color={family.colorHex} />
                <span className="font-mono text-[10px] text-slate-100 tabular-nums">
                  {previewTier >= 4 ? '15m' : previewTier === 3 ? '12m' : '10m'}
                </span>
              </div>
            </div>

            {/* Center Character Stage */}
            <div className="flex-1 flex items-center justify-center relative py-4">
              {/* Boss Telegraph override ring */}
              {telegraphActive && (
                <div
                  className="pointer-events-none absolute w-48 h-20 rounded-full border-2 border-red-500 bg-red-600/20"
                  style={{ bottom: '18%' }}
                  aria-hidden="true"
                />
              )}

              {/* Tier 4/5 Full Body Aura Glow */}
              {previewTier >= 4 && (
                <div
                  className="pointer-events-none absolute w-32 h-40 rounded-full blur-xl transition-opacity duration-200"
                  style={{
                    background: `radial-gradient(circle, ${family.colorHex}88 0%, ${family.secondaryHex}33 45%, transparent 72%)`,
                    opacity: auraOpacity,
                  }}
                  aria-hidden="true"
                />
              )}

              {/* Tier 5 Ascendant Rotating Tri-Circle / Crown Halo */}
              {previewTier >= 5 && (
                <svg
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute w-36 h-36 transition-opacity duration-200"
                  style={{ opacity: auraOpacity }}
                  aria-hidden="true"
                >
                  <circle
                    cx="60"
                    cy="52"
                    r="38"
                    fill="none"
                    stroke={family.colorHex}
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                  <circle
                    cx="60"
                    cy="52"
                    r="30"
                    fill="none"
                    stroke={family.secondaryHex}
                    strokeWidth="1.2"
                  />
                </svg>
              )}

              {/* Tier 3+ Foot Decal Ring */}
              {previewTier >= 3 && (
                <div
                  className="pointer-events-none absolute w-32 h-11 rounded-full border-2 transition-opacity duration-200"
                  style={{
                    bottom: '22%',
                    borderColor: family.colorHex,
                    background: `${family.colorHex}1F`,
                    opacity: auraOpacity,
                  }}
                  aria-hidden="true"
                />
              )}

              {/* Tier 2+ Micro-Motes */}
              {previewTier >= 2 && (
                <div
                  className="pointer-events-none absolute w-28 h-28 transition-opacity duration-200"
                  style={{ opacity: auraOpacity }}
                  aria-hidden="true"
                >
                  <span
                    className="absolute top-3 left-4 h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: family.colorHex }}
                  />
                  <span
                    className="absolute top-8 right-3 h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: family.secondaryHex }}
                  />
                  <span
                    className="absolute bottom-9 left-2 h-1 w-1 rounded-full"
                    style={{ backgroundColor: family.colorHex }}
                  />
                  {previewTier >= 4 && (
                    <span
                      className="absolute top-1 right-10 h-2 w-2 rounded-full"
                      style={{ backgroundColor: family.colorHex }}
                    />
                  )}
                </div>
              )}

              {/* Hero Y-Billboard Silhouette */}
              <svg
                viewBox="0 0 64 96"
                className="relative z-10 h-28 w-20"
                style={{
                  filter:
                    previewTier >= 2
                      ? `drop-shadow(0 0 ${previewTier >= 4 ? 7 : 2.5}px ${family.colorHex})`
                      : 'none',
                  opacity: telegraphActive ? 0.92 : 1,
                }}
                aria-label="Stylized adventurer silhouette showing active buff VFX tier"
              >
                {/* Head + Visor */}
                <circle cx="32" cy="18" r="10" fill="#cbd5e1" />
                <rect x="26" y="15" width="12" height="4" rx="2" fill="#0f172a" />
                {/* Lightweight scarf & vest */}
                <path d="M22 30h20l4 24H18l4-24Z" fill="#94a3b8" />
                <path d="M24 30h16l-2 10H26l-2-10Z" fill="#334155" />
                {/* Arms */}
                <rect x="14" y="33" width="6" height="20" rx="3" fill="#cbd5e1" />
                <rect x="44" y="33" width="6" height="20" rx="3" fill="#cbd5e1" />
                {/* Cropped trousers & boots */}
                <rect x="22" y="54" width="8" height="22" rx="2" fill="#475569" />
                <rect x="34" y="54" width="8" height="22" rx="2" fill="#475569" />
                <rect x="21" y="76" width="10" height="7" rx="2" fill="#1e293b" />
                <rect x="33" y="76" width="10" height="7" rx="2" fill="#1e293b" />
              </svg>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-300 border-t border-slate-800 pt-2.5 z-10">
              <span>
                {family.sampleBuff} · <strong className="text-white">{tierMeta.name}</strong>
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                {telegraphActive ? 'Telegraph wins' : `Aura α ${Math.round(auraOpacity * 100)}%`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 6-Tier Ladder */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="px-4 py-3 whitespace-nowrap">Tier</th>
              <th className="px-4 py-3">Sources</th>
              <th className="px-4 py-3">World VFX (Hybrid 2.5D)</th>
              <th className="px-4 py-3">HUD Track</th>
              <th className="px-4 py-3">Apply Cue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {BUFF_VISUAL_TIERS.map((tier) => (
              <tr key={tier.tierLabel} className="hover:bg-slate-50/70">
                <td className="px-4 py-3 align-top whitespace-nowrap">
                  <div className="font-mono text-xs font-semibold text-slate-900">
                    {tier.tierLabel}
                  </div>
                  <div className="text-xs text-slate-500">{tier.name}</div>
                </td>
                <td className="px-4 py-3 align-top text-xs text-slate-600 leading-relaxed">
                  {tier.sources}
                </td>
                <td className="px-4 py-3 align-top text-xs font-medium text-slate-800 leading-relaxed">
                  {tier.worldVfx}
                </td>
                <td className="px-4 py-3 align-top text-xs text-slate-600 leading-relaxed">
                  {tier.hudRule}
                </td>
                <td className="px-4 py-3 align-top text-xs text-slate-600 leading-relaxed">
                  {tier.audioCue}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Food Quality Scaling Matrix */}
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Food Quality VFX Escalation (Acts I–III)
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            The same recipe grows visibly stronger from Wilds rations (Plain/Hearty) up to town-kitchen “Lock In” Sovereign dishes.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Meal</th>
                <th className="px-4 py-3 whitespace-nowrap">Act</th>
                <th className="px-4 py-3">Plain / Hearty (T1)</th>
                <th className="px-4 py-3">Vintage (T2)</th>
                <th className="px-4 py-3">Relic (T3)</th>
                <th className="px-4 py-3">Sovereign (T4)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {FOOD_VFX_EXAMPLES.map((row) => (
                <tr key={row.meal} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 align-top">
                    <div className="font-medium text-slate-900 whitespace-nowrap">{row.meal}</div>
                    <div className="text-xs text-slate-500">{row.family}</div>
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-600 whitespace-nowrap">
                    {row.act}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-600">{row.tier1}</td>
                  <td className="px-4 py-3 align-top text-xs text-slate-700">{row.tier2}</td>
                  <td className="px-4 py-3 align-top text-xs text-slate-800">{row.tier3}</td>
                  <td className="px-4 py-3 align-top text-xs font-medium text-slate-900">
                    {row.tier4}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Non-Food Buff Systems */}
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Non-Food Buff Signatures (Zero Visual Confusion)
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Distinct anchor points separate Hearth-Spool Draws, Era-Shift bubbles, Ring polarity, Body Implants, and Architect Resonance from cooked food.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">System Source</th>
                <th className="px-4 py-3 whitespace-nowrap">Default Tier</th>
                <th className="px-4 py-3 whitespace-nowrap">Sprite Anchor</th>
                <th className="px-4 py-3">Visual Signature</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {BUFF_SYSTEM_MAPPINGS.map((row) => (
                <tr key={row.source} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                    {row.source}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-700 whitespace-nowrap">
                    {row.defaultTier}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                    {row.anchor}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {row.signature}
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
