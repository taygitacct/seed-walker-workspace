import { useMemo, useState } from 'react';
import {
  ACT1_MENAGERIE_PETS,
  HOMESTEAD_CARRYOVER_ROWS,
  HOUSING_CONCEPT_IMAGES,
  MATERIAL_REBIRTH_MATRIX,
  PET_GEAR_SLOTS,
} from '../data/housingPetData';
import {
  computeAnchorBudget,
  computePetBondBonus,
  filterMaterialsByGroup,
  isHousingUnlockedForLoop,
  type MaterialSourceGroup,
} from '../lib/housingPetLogic';

interface HousingPetsSectionProps {
  onOpenDocument: (docId: string) => void;
}

const SOURCE_TABS: { id: MaterialSourceGroup; label: string }[] = [
  { id: 'all', label: 'All (17)' },
  { id: 'benign', label: 'Benign Drops' },
  { id: 'malevolent', label: 'Malevolent Drops' },
  { id: 'world', label: 'Salvage & World' },
];

export function HousingPetsSection({ onOpenDocument }: HousingPetsSectionProps) {
  const [seedLoop, setSeedLoop] = useState(4);
  const [bondLevel, setBondLevel] = useState(14);
  const [sourceGroup, setSourceGroup] = useState<MaterialSourceGroup>('all');

  const unlocked = isHousingUnlockedForLoop(seedLoop);
  const anchorBudget = computeAnchorBudget(seedLoop);
  const bond = useMemo(() => computePetBondBonus(bondLevel), [bondLevel]);
  const visibleMaterials = useMemo(
    () => filterMaterialsByGroup(MATERIAL_REBIRTH_MATRIX, sourceGroup),
    [sourceGroup]
  );

  return (
    <section
      className="space-y-6 scroll-mt-20"
      aria-labelledby="housing-pets-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2
            id="housing-pets-heading"
            className="font-display text-xl font-bold text-slate-900"
          >
            Future Plan: Housing &amp; Pet Menagerie (Loop 3+)
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
            Opens after the first 2–3 playthroughs so Loops 1–2 stay tight—turning every surplus,
            junk, and bestiary drop into cozy homestead furniture, Anchor Pylon heirlooms, and 4-slot pet gear.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenDocument('housing-pets-future')}
          className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
        >
          Open housing &amp; pets future plan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <figure className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <img
            src={HOUSING_CONCEPT_IMAGES.homestead.src}
            alt={HOUSING_CONCEPT_IMAGES.homestead.alt}
            className="w-full aspect-video object-cover"
            loading="lazy"
          />
          <figcaption className="px-4 py-2.5 text-xs text-slate-600 border-t border-slate-100">
            {HOUSING_CONCEPT_IMAGES.homestead.caption}
          </figcaption>
        </figure>
        <figure className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <img
            src={HOUSING_CONCEPT_IMAGES.menagerie.src}
            alt={HOUSING_CONCEPT_IMAGES.menagerie.alt}
            className="w-full aspect-video object-cover"
            loading="lazy"
          />
          <figcaption className="px-4 py-2.5 text-xs text-slate-600 border-t border-slate-100">
            {HOUSING_CONCEPT_IMAGES.menagerie.caption}
          </figcaption>
        </figure>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="housing-loop-slider" className="font-semibold text-slate-900">
                Seed Loop Progression
              </label>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                Loop {seedLoop}
              </span>
            </div>
            <input
              id="housing-loop-slider"
              type="range"
              min={1}
              max={20}
              value={seedLoop}
              onChange={(e) => setSeedLoop(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer"
            />
            <p className="text-slate-600 leading-relaxed">
              {unlocked ? (
                <>
                  <span className="font-semibold text-emerald-800">Anchor Terrace unlocked</span>{' '}
                  — persists 1 Core Room + Blueprints +{' '}
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {anchorBudget} Anchored Heirlooms
                  </span>{' '}
                  across Seed Migrations.
                </>
              ) : (
                <>
                  <span className="font-semibold text-slate-700">Dormant on Loop {seedLoop}</span>{' '}
                  — stays tucked away until Loop 3+ so early playthroughs focus cleanly on Acts I–III.
                </>
              )}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="pet-bond-slider" className="font-semibold text-slate-900">
                Pet Bond Level (Sub-Linear)
              </label>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                Lv. {bond.level} · {bond.tierLabel}
              </span>
            </div>
            <input
              id="pet-bond-slider"
              type="range"
              min={1}
              max={80}
              value={bondLevel}
              onChange={(e) => setBondLevel(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer"
            />
            <p className="text-slate-600 leading-relaxed">
              Utility feel:{' '}
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                +{bond.utilityBonusPct}%
              </span>{' '}
              · Homestead mood yield:{' '}
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                +{bond.moodYieldBonusPct}%
              </span>{' '}
              (tapers gently so pets never replace combat mastery or P.I.P.).
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Act I Benign Menagerie Roster &amp; 4-Slot Pet Tack
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            All 6 friendly creatures from the wilds become non-lethal utility companions alongside P.I.P., plus hatchable egg morphs.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Companion</th>
                <th className="px-4 py-3 whitespace-nowrap">Role</th>
                <th className="px-4 py-3">Field Utility</th>
                <th className="px-4 py-3">Homestead Duty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ACT1_MENAGERIE_PETS.map((pet) => (
                <tr key={pet.name} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 align-top">
                    <div className="font-medium text-slate-900 whitespace-nowrap">{pet.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{pet.habitat}</div>
                  </td>
                  <td className="px-4 py-3 align-top text-xs font-medium text-slate-800 whitespace-nowrap">
                    {pet.role}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-600 leading-relaxed">
                    {pet.fieldUtility}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-600 leading-relaxed">
                    {pet.homesteadDuty}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 rounded-lg border border-slate-200 bg-white p-4 text-xs">
          {PET_GEAR_SLOTS.map((slot) => (
            <div key={slot.slot} className="space-y-1">
              <div className="font-semibold text-slate-900">{slot.slot}</div>
              <p className="text-slate-500">{slot.examples}</p>
              <p className="text-slate-700 leading-relaxed">{slot.purpose}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Material Rebirth Matrix (&ldquo;Everything Has Value Now&rdquo;)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Low-value drops, scrap, and surplus bestiary parts become core ingredients for Housing &amp; Pet crafting.
            </p>
          </div>
          <div
            role="group"
            aria-label="Filter materials by source"
            className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start shrink-0"
          >
            {SOURCE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSourceGroup(tab.id)}
                aria-pressed={sourceGroup === tab.id}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  sourceGroup === tab.id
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
                <th className="px-4 py-3 whitespace-nowrap">Material</th>
                <th className="px-4 py-3 whitespace-nowrap">Old Value</th>
                <th className="px-4 py-3">New Housing Use</th>
                <th className="px-4 py-3">New Pet &amp; Menagerie Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleMaterials.map((row) => (
                <tr key={row.material} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 align-top">
                    <div className="font-medium text-slate-900 whitespace-nowrap">
                      {row.material}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{row.source}</div>
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-500 whitespace-nowrap">
                    {row.oldValue}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-700 leading-relaxed">
                    {row.housingUse}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-700 leading-relaxed">
                    {row.petUse}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="px-4 py-3 whitespace-nowrap">Homestead / Pet Element</th>
              <th className="px-4 py-3 whitespace-nowrap">Seed Migration Rule</th>
              <th className="px-4 py-3">Persistence &amp; World Hook</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {HOMESTEAD_CARRYOVER_ROWS.map((row) => (
              <tr key={row.element} className="hover:bg-slate-50/70">
                <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                  {row.element}
                </td>
                <td className="px-4 py-3 text-xs font-medium text-slate-800 whitespace-nowrap">
                  {row.persists}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                  {row.rule}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
