import { useMemo, useState } from 'react';
import {
  ACT1_ENEMY_LORE,
  ACT1_NPC_BARKS,
  THREE_VOICE_BEATS,
  type BarkMode,
  type EnemyTier,
} from '../data/livingDialogueData';

interface LivingDialogueSectionProps {
  onOpenDocument: (docId: string) => void;
}

const BARK_MODES: { id: BarkMode; label: string }[] = [
  { id: 'loop1', label: 'Loop 1' },
  { id: 'loop2Era', label: 'Loop 2+ / Era' },
  { id: 'playerRead', label: 'Player Read' },
  { id: 'crossNpc', label: 'Cross-NPC & World' },
];

const ENEMY_TABS: { id: EnemyTier; label: string }[] = [
  { id: 'elite', label: 'Elites (5)' },
  { id: 'miniboss', label: 'Mini-Bosses (5)' },
  { id: 'dungeon', label: 'Dungeon Bosses (4)' },
  { id: 'world', label: 'World Bosses (2)' },
];

export function LivingDialogueSection({ onOpenDocument }: LivingDialogueSectionProps) {
  const [beatId, setBeatId] = useState(THREE_VOICE_BEATS[2].id);
  const [barkMode, setBarkMode] = useState<BarkMode>('crossNpc');
  const [enemyTier, setEnemyTier] = useState<EnemyTier>('dungeon');
  const [selectedEnemyName, setSelectedEnemyName] = useState<string>(
    'Foreman Grate, The Iron Millipede'
  );

  const activeBeat =
    THREE_VOICE_BEATS.find((b) => b.id === beatId) ?? THREE_VOICE_BEATS[0];

  const visibleEnemies = useMemo(
    () => ACT1_ENEMY_LORE.filter((e) => e.tier === enemyTier),
    [enemyTier]
  );

  const selectedEnemy = useMemo(
    () =>
      visibleEnemies.find((e) => e.name === selectedEnemyName) ??
      visibleEnemies[0],
    [visibleEnemies, selectedEnemyName]
  );

  return (
    <section
      className="space-y-8 border-t border-slate-200 pt-8"
      aria-labelledby="living-dialogue-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2
            id="living-dialogue-heading"
            className="font-display text-xl font-bold text-slate-900"
          >
            Act I Three-Voice Narration, 8-Tag NPC Deck &amp; Enemy Lore
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
            Hero inner thoughts paired with P.I.P.’s mind-reading riffs, The Unseen “Watcher”
            for major beats, NPCs who gossip about each other and world progress, and full Act I boss dossiers.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenDocument('act1-living-dialogue')}
          className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
        >
          Open full dialogue &amp; boss lore doc
        </button>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Three-Voice Beat Preview
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Compare how Inner Thoughts, P.I.P., and The Watcher hand off key Act I moments.
            </p>
          </div>
          <div
            role="group"
            aria-label="Choose Act I narration beat"
            className="flex flex-wrap gap-1.5"
          >
            {THREE_VOICE_BEATS.map((beat) => (
              <button
                key={beat.id}
                type="button"
                onClick={() => setBeatId(beat.id)}
                aria-pressed={beat.id === beatId}
                className={`rounded border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  beat.id === beatId
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {beat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-200 pt-4 text-sm">
          <div className="text-xs font-medium text-slate-500">{activeBeat.moment}</div>

          {activeBeat.watcher && (
            <blockquote className="rounded-md bg-slate-900 px-5 py-4 text-center text-slate-100">
              <div className="text-[11px] font-semibold tracking-widest uppercase text-amber-300 mb-1.5">
                The Unseen “Watcher”
              </div>
              <p className="font-serif italic leading-relaxed max-w-2xl mx-auto">
                “{activeBeat.watcher}”
              </p>
            </blockquote>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-md border border-amber-200 bg-amber-50/50 px-4 py-3 space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-amber-800">
                Hero · Inner Thought
              </div>
              <p className="text-xs sm:text-sm italic text-slate-900 leading-relaxed">
                “{activeBeat.heroThought}”
              </p>
            </div>
            <div className="rounded-md border border-cyan-200 bg-cyan-50/50 px-4 py-3 space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-cyan-800">
                P.I.P. · Mind-Read Riff
              </div>
              <p className="text-xs sm:text-sm text-slate-900 leading-relaxed">
                “{activeBeat.pipRiff}”
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              8-Tag Living World NPC Deck (9 Voices)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Preview how NPCs react to Loops, Eras, Weather, Player state, each other, and greater basin progress.
            </p>
          </div>
          <div
            role="group"
            aria-label="Select NPC context mode"
            className="inline-flex flex-wrap items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start shrink-0"
          >
            {BARK_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setBarkMode(mode.id)}
                aria-pressed={barkMode === mode.id}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  barkMode === mode.id
                    ? 'bg-white text-slate-900'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">NPC</th>
                <th className="px-4 py-3 whitespace-nowrap">Context Tag</th>
                <th className="px-4 py-3">Flavor Line</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ACT1_NPC_BARKS.map((npc) => {
                const entry = npc.barks[barkMode];
                return (
                  <tr key={npc.name} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 align-top">
                      <div className="font-medium text-slate-900 whitespace-nowrap">
                        {npc.name}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {npc.location} · {npc.personality}
                      </div>
                    </td>
                    <td className="px-4 py-3 align-top text-xs font-medium text-amber-800 whitespace-nowrap">
                      {entry.tag}
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-slate-700 italic leading-relaxed">
                      “{entry.line}”
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Act I Named Enemy &amp; Boss Encounter Dossiers
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Select any enemy row to inspect its Three-Voice intro, Era-Shift twist, drops, and town gossip fallout.
            </p>
          </div>
          <div
            role="group"
            aria-label="Filter Act I enemy tier"
            className="inline-flex flex-wrap items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start shrink-0"
          >
            {ENEMY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setEnemyTier(tab.id);
                  const first = ACT1_ENEMY_LORE.find((e) => e.tier === tab.id);
                  if (first) setSelectedEnemyName(first.name);
                }}
                aria-pressed={enemyTier === tab.id}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  enemyTier === tab.id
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
                <th className="px-4 py-3 whitespace-nowrap">Name / Prefix</th>
                <th className="px-4 py-3 whitespace-nowrap">Location</th>
                <th className="px-4 py-3">Story Lore</th>
                <th className="px-4 py-3">Signature Beat / Tell</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleEnemies.map((enemy) => {
                const isSelected = selectedEnemy?.name === enemy.name;
                return (
                  <tr
                    key={enemy.name}
                    className={isSelected ? 'bg-slate-50' : 'hover:bg-slate-50/70'}
                  >
                    <td className="px-4 py-3 align-top">
                      <button
                        type="button"
                        onClick={() => setSelectedEnemyName(enemy.name)}
                        aria-pressed={isSelected}
                        className="text-left group focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
                      >
                        <div className="font-medium text-slate-900 whitespace-nowrap group-hover:underline">
                          {enemy.name}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{enemy.species}</div>
                      </button>
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-slate-600 whitespace-nowrap">
                      {enemy.location}
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-slate-700 leading-relaxed">
                      {enemy.lore}
                    </td>
                    <td className="px-4 py-3 align-top text-xs font-medium text-slate-800 leading-relaxed">
                      {enemy.signatureBeat}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {selectedEnemy && (
          <div
            aria-label="Selected enemy encounter dossier"
            className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <h4 className="font-display text-lg font-bold text-slate-900">
                  {selectedEnemy.name}
                </h4>
                <div className="text-xs text-slate-500">
                  {selectedEnemy.species} · {selectedEnemy.location}
                </div>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Encounter Dossier
              </span>
            </div>

            {selectedEnemy.watcherIntro && (
              <blockquote className="rounded-md bg-slate-900 px-4 py-3 text-center text-slate-100">
                <div className="text-[10px] font-semibold tracking-widest uppercase text-amber-300 mb-1">
                  The Unseen “Watcher”
                </div>
                <p className="text-xs sm:text-sm font-serif italic leading-relaxed">
                  “{selectedEnemy.watcherIntro}”
                </p>
              </blockquote>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-md border border-amber-200 bg-amber-50/50 px-3.5 py-2.5 space-y-0.5">
                <div className="font-semibold text-amber-800">Hero · Inner Thought</div>
                <p className="italic text-slate-900 leading-relaxed">
                  “{selectedEnemy.heroThought}”
                </p>
              </div>
              <div className="rounded-md border border-cyan-200 bg-cyan-50/50 px-3.5 py-2.5 space-y-0.5">
                <div className="font-semibold text-cyan-800">P.I.P. · Mind-Read Riff</div>
                <p className="text-slate-900 leading-relaxed">
                  “{selectedEnemy.pipRiff}”
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-200 pt-4 text-xs">
              <div className="space-y-1">
                <div className="font-semibold text-slate-900">Phase &amp; Era-Shift Twist</div>
                <p className="text-slate-600 leading-relaxed">
                  {selectedEnemy.phaseAndEraTwist}
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-slate-900">Defeat Beat &amp; Drops</div>
                <p className="text-slate-600 leading-relaxed">
                  {selectedEnemy.defeatAndDrops}
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-slate-900">Town Gossip Fallout</div>
                <p className="text-slate-600 leading-relaxed italic">
                  {selectedEnemy.townFallout}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
