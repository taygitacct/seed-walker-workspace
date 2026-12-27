import { useState } from 'react';
import { Eye, RefreshCw } from 'lucide-react';
import type { ActScope } from '../data/documents';
import {
  formatAffixTable,
  rollDungeonItem,
  type ItemRarity,
  type RolledItem,
} from '../lib/lootGenerator';

interface DungeonItemizationSectionProps {
  onOpenDocument: (docId: string) => void;
}

const RARITY_STYLES: Record<ItemRarity, { label: string; color: string }> = {
  normal: { label: 'Normal', color: 'text-slate-600' },
  magic: { label: 'Magic', color: 'text-blue-700' },
  cursed: { label: 'Cursed', color: 'text-red-700' },
  unique: { label: 'Unique', color: 'text-amber-700' },
};

const ERA_LABELS: Record<Exclude<ActScope, 'all'>, string> = {
  act1: 'Act I · Past',
  act2: 'Act II · Present',
  act3: 'Act III · Future',
};

const INITIAL_DROPS: RolledItem[] = [
  {
    id: 'seed-drop-1',
    displayName: 'Sun-Kissed Geode Pickaxe of the Delver',
    baseName: 'Geode Pickaxe',
    slot: 'Main-Hand',
    era: 'act1',
    rarity: 'magic',
    baseStat: '14–19 DMG',
    durability: 48,
    maxDurability: 48,
    prefix: {
      id: 'sun-kissed',
      type: 'prefix',
      label: 'Sun-Kissed',
      effect: '+20% Light Radius, +8% Amber Damage',
      era: 'act1',
    },
    suffix: {
      id: 'delver',
      type: 'suffix',
      label: 'of the Delver',
      effect: '+12% Mining Speed, +10% Stamina Regen',
      era: 'act1',
    },
    identified: true,
    floorLabel: 'Floor 1',
  },
  {
    id: 'seed-drop-2',
    displayName: 'Cracked Brass Miner Visor of Static',
    baseName: 'Brass Miner Visor',
    slot: 'Helmet',
    era: 'act1',
    rarity: 'cursed',
    baseStat: '+6 Armor',
    durability: 31,
    maxDurability: 31,
    prefix: {
      id: 'cracked',
      type: 'prefix',
      label: 'Cracked',
      effect: '+30% Crit Damage, -15% Max Durability',
      era: 'any',
      cursed: true,
    },
    suffix: {
      id: 'static',
      type: 'suffix',
      label: 'of Static',
      effect: '+22% Attack Power, -2 Light Radius',
      era: 'any',
      cursed: true,
    },
    identified: false,
    floorLabel: 'Floor 2',
  },
];

export function DungeonItemizationSection({
  onOpenDocument,
}: DungeonItemizationSectionProps) {
  const [selectedEra, setSelectedEra] =
    useState<Exclude<ActScope, 'all'>>('act1');
  const [floorRun, setFloorRun] = useState(1);
  const [drops, setDrops] = useState<RolledItem[]>(INITIAL_DROPS);

  const affixRows = formatAffixTable();

  const handleRollFloor = () => {
    const nextFloor = floorRun + 1;
    setFloorRun(nextFloor);
    const rolled: RolledItem[] = [
      rollDungeonItem(selectedEra, Math.random, nextFloor),
      rollDungeonItem(selectedEra, Math.random, nextFloor),
      rollDungeonItem(selectedEra, Math.random, nextFloor),
    ];
    setDrops(rolled);
  };

  const handleIdentify = (id: string) => {
    setDrops((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, identified: true } : item
      )
    );
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Procedural Dungeons &amp; Diablo 1–Style Itemization
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 max-w-3xl">
            Dungeons generate fresh room graphs, shrines, secret walls, and
            loot vaults on entry so they stay replayable within the same Seed
            run-through. Drops roll wide prefix/suffix variation, durability,
            cursed tradeoffs, and unidentified finds.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenDocument('gear-food')}
          className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
        >
          Read full loot spec
        </button>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-200 pb-5 text-xs">
          <div className="space-y-1">
            <div className="font-semibold text-slate-900">
              On-the-spot replayability
            </div>
            <p className="text-slate-600 leading-relaxed">
              Every entrance rolls a fresh floor layout, chokepoints, secret
              cracked walls, and elite packs without waiting for a Seed
              Migration.
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-slate-900">
              Prefix, suffix &amp; curse rolls
            </div>
            <p className="text-slate-600 leading-relaxed">
              Drops span Normal, Magic (blue), Cursed/Volatile (red upside +
              downside), and Unique (gold) tiers modulated by Era-Shift state.
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-slate-900">
              Unidentified finds &amp; durability
            </div>
            <p className="text-slate-600 leading-relaxed">
              Higher-tier drops spawn Unidentified until scanned by P.I.P. or
              the Chronicler, and wear down until repaired by the Craftsman.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Select dungeon era"
                className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 shrink-0"
              >
                {(['act1', 'act2', 'act3'] as const).map((era) => (
                  <button
                    key={era}
                    type="button"
                    onClick={() => setSelectedEra(era)}
                    aria-pressed={selectedEra === era}
                    className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      selectedEra === era
                        ? 'bg-white text-slate-900'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {ERA_LABELS[era]}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                Sample run #{floorRun}
              </span>
            </div>

            <button
              type="button"
              onClick={handleRollFloor}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-slate-900 px-3.5 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap self-start sm:self-auto"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Roll sample drops</span>
            </button>
          </div>

          <ul className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {drops.map((item) => {
              const style = RARITY_STYLES[item.rarity];
              return (
                <li
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs">
                      <span className={`font-semibold ${style.color}`}>
                        {style.label}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500">{item.slot}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500 font-mono tabular-nums">
                        {item.baseStat}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500 font-mono tabular-nums">
                        Durability {item.durability}/{item.maxDurability}
                      </span>
                    </div>

                    <div className="text-sm font-semibold text-slate-900">
                      {item.identified
                        ? item.displayName
                        : `Unidentified ${item.baseName}`}
                    </div>

                    {item.identified ? (
                      <div className="text-xs text-slate-600 space-y-0.5">
                        {item.uniqueEffect && <p>{item.uniqueEffect}</p>}
                        {item.prefix && (
                          <p>
                            <span className="font-medium text-slate-800">
                              {item.prefix.label}:
                            </span>{' '}
                            {item.prefix.effect}
                          </p>
                        )}
                        {item.suffix && (
                          <p>
                            <span className="font-medium text-slate-800">
                              {item.suffix.label}:
                            </span>{' '}
                            {item.suffix.effect}
                          </p>
                        )}
                        {!item.uniqueEffect && !item.prefix && !item.suffix && (
                          <p className="text-slate-500">
                            Clean base item ready for crafting or Era-Shift
                            infusion.
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 italic">
                        Scan with P.I.P. to reveal rolled affixes and curse
                        tradeoffs.
                      </p>
                    )}
                  </div>

                  {!item.identified && (
                    <button
                      type="button"
                      onClick={() => handleIdentify(item.id)}
                      className="inline-flex h-8 items-center gap-1.5 rounded border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap self-start sm:self-center shrink-0"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Identify</span>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="px-4 py-3 whitespace-nowrap">Affix</th>
              <th className="px-4 py-3 whitespace-nowrap">Slot</th>
              <th className="px-4 py-3 whitespace-nowrap">Era pool</th>
              <th className="px-4 py-3">Stat modifier &amp; tradeoff</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {affixRows.map((affix) => (
              <tr key={affix.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3 text-xs font-semibold whitespace-nowrap">
                  <span
                    className={
                      affix.cursed ? 'text-red-700' : 'text-slate-900'
                    }
                  >
                    {affix.label}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap capitalize">
                  {affix.type}
                  {affix.cursed ? ' · Cursed' : ''}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                  {affix.era === 'any' ? 'All Acts' : ERA_LABELS[affix.era]}
                </td>
                <td className="px-4 py-3 text-xs text-slate-700">
                  {affix.effect}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
