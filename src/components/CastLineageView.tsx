import { useMemo, useState } from 'react';
import { SOUL_THREAD_CAST, type SoulThreadMember } from '../data/canonData';
import { LivingDialogueSection } from './LivingDialogueSection';

interface CastLineageViewProps {
  onOpenDocument: (docId: string) => void;
}

type CastFilter = 'all' | 'main' | 'side';

export function CastLineageView({ onOpenDocument }: CastLineageViewProps) {
  const [filter, setFilter] = useState<CastFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(SOUL_THREAD_CAST[1].id);

  const filtered = useMemo(() => {
    if (filter === 'all') return SOUL_THREAD_CAST;
    return SOUL_THREAD_CAST.filter((m) => m.group === filter);
  }, [filter]);

  const selected: SoulThreadMember | undefined = useMemo(() => {
    return (
      filtered.find((m) => m.id === selectedId) ??
      SOUL_THREAD_CAST.find((m) => m.id === selectedId) ??
      filtered[0]
    );
  }, [filtered, selectedId]);

  return (
    <div className="mx-auto w-full max-w-[1220px] px-4 py-8 sm:px-6 lg:px-10 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Soul-Thread Cast Lineage
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Every recurring character persists across all three eras as a
            descendant, clone, or digital echo. Select any row to inspect their
            arc and Loop 2+ déjà vu hook.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter cast group"
          className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start shrink-0"
        >
          {(
            [
              { id: 'all', label: 'All (9)' },
              { id: 'main', label: 'Main Hub (5)' },
              { id: 'side', label: 'Side Expansion (4)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={filter === tab.id}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-slate-900'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="px-4 py-3 whitespace-nowrap">Archetype</th>
              <th className="px-4 py-3 whitespace-nowrap text-amber-800">
                Act I · Underworld
              </th>
              <th className="px-4 py-3 whitespace-nowrap text-cyan-800">
                Act II · Overworld
              </th>
              <th className="px-4 py-3 whitespace-nowrap text-indigo-800">
                Act III · Moon
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.map((member) => {
              const isSelected = selected?.id === member.id;
              return (
                <tr
                  key={member.id}
                  className={isSelected ? 'bg-slate-50' : 'hover:bg-slate-50/70'}
                >
                  <td className="px-4 py-3.5 align-top">
                    <button
                      type="button"
                      onClick={() => setSelectedId(member.id)}
                      aria-pressed={isSelected}
                      className="text-left group focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
                    >
                      <div className="font-semibold text-slate-900 group-hover:underline">
                        {member.archetype}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {member.role} · {member.group === 'main' ? 'Main' : 'Side'}
                      </div>
                    </button>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <div className="font-medium text-slate-900">
                      {member.act1.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {member.act1.location}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <div className="font-medium text-slate-900">
                      {member.act2.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {member.act2.location}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <div className="font-medium text-slate-900">
                      {member.act3.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {member.act3.location}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selected && (
        <section
          aria-label="Selected lineage details"
          className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs font-semibold text-slate-500">
                {selected.group === 'main' ? 'Main Hub Lineage' : 'Side Expansion Lineage'} ·{' '}
                {selected.role}
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                {selected.archetype}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenDocument(selected.relatedDocId)}
              className="rounded-md border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              Open related document
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-amber-700">
                Act I · {selected.act1.location}
              </div>
              <h3 className="text-sm font-semibold text-slate-900">
                {selected.act1.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {selected.act1.note}
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-cyan-700">
                Act II · {selected.act2.location}
              </div>
              <h3 className="text-sm font-semibold text-slate-900">
                {selected.act2.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {selected.act2.note}
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-indigo-700">
                Act III · {selected.act3.location}
              </div>
              <h3 className="text-sm font-semibold text-slate-900">
                {selected.act3.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {selected.act3.note}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-200 pt-5 text-xs">
            <div className="space-y-1">
              <div className="font-semibold text-slate-900">Recurring trait</div>
              <p className="text-slate-600 leading-relaxed">
                {selected.signatureTrait}
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-semibold text-slate-900">Loop 2+ déjà vu hook</div>
              <p className="text-slate-600 leading-relaxed italic">
                {selected.dejaVuHook}
              </p>
            </div>
          </div>
        </section>
      )}

      <LivingDialogueSection onOpenDocument={onOpenDocument} />
    </div>
  );
}
