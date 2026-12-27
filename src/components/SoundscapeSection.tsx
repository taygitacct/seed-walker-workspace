import { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  ACT1_SOUNDSCAPE_CUES,
  ACT2_SOUNDSCAPE_CUES,
  ACT3_SOUNDSCAPE_CUES,
  ADAPTIVE_AUDIO_STEMS,
  LOOP_AUDIO_DRIFT_LADDER,
  type SoundscapeZoneGroup,
} from '../data/audioData';
import {
  MOTIF_PRESETS,
  playMotifPreview,
  type MotifEra,
} from '../lib/motifPlayer';

interface SoundscapeSectionProps {
  onOpenDocument: (docId: string) => void;
}

const ZONE_FILTERS: { id: 'all' | SoundscapeZoneGroup; label: string }[] = [
  { id: 'all', label: 'All Zones' },
  { id: 'hub', label: 'Hub & Streets' },
  { id: 'instance', label: 'Instanced Hubs' },
  { id: 'wilds', label: 'Wilds' },
  { id: 'gate', label: 'Dungeon Gates' },
  { id: 'dungeon', label: 'Dungeons' },
  { id: 'stings', label: 'Stings & Motifs' },
];

export function SoundscapeSection({ onOpenDocument }: SoundscapeSectionProps) {
  const [selectedAct, setSelectedAct] = useState<'act1' | 'act2' | 'act3'>('act3');
  const [zoneFilter, setZoneFilter] = useState<'all' | SoundscapeZoneGroup>('all');
  const [activeMotif, setActiveMotif] = useState<MotifEra | null>(null);
  const clearTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current);
      }
    };
  }, []);

  const activeCues =
    selectedAct === 'act3'
      ? ACT3_SOUNDSCAPE_CUES
      : selectedAct === 'act2'
        ? ACT2_SOUNDSCAPE_CUES
        : ACT1_SOUNDSCAPE_CUES;

  const visibleCues = useMemo(() => {
    if (zoneFilter === 'all') return activeCues;
    return activeCues.filter((cue) => cue.group === zoneFilter);
  }, [activeCues, zoneFilter]);

  const handlePlayMotif = (id: MotifEra) => {
    const started = playMotifPreview(id);
    if (!started) return;
    setActiveMotif(id);
    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current);
    }
    const durationMs =
      id === 'architect' ? 950 : id === 'countess' ? 2350 : id === 'act3' ? 2850 : id === 'harmony' ? 3000 : 2300;
    clearTimerRef.current = window.setTimeout(() => {
      setActiveMotif(null);
      clearTimerRef.current = null;
    }, durationMs);
  };

  return (
    <section
      className="space-y-6 scroll-mt-20"
      aria-labelledby="soundscape-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="soundscape-heading"
            className="font-display text-xl font-bold text-slate-900"
          >
            Soundscape &amp; 10-Loop Audio Progression
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
            Key-locked 5-stem music architecture for Godot 4 (AudioStreamSynchronized)
            growing from Act I warm stone through Act II wet neon into Act III glass vacuum and Loop 10+ Countess resonance.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Select soundscape act"
            className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5"
          >
            {(['act1', 'act2', 'act3'] as const).map((actId) => (
              <button
                key={actId}
                type="button"
                onClick={() => {
                  setSelectedAct(actId);
                  setZoneFilter('all');
                }}
                aria-pressed={selectedAct === actId}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedAct === actId
                    ? 'bg-white text-slate-900'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {actId === 'act1'
                  ? 'Act I · Underworld'
                  : actId === 'act2'
                    ? 'Act II · Overworld'
                    : 'Act III · Moon'}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenDocument(
                selectedAct === 'act3'
                  ? 'act3-soundscape'
                  : selectedAct === 'act2'
                    ? 'act2-soundscape'
                    : 'act1-soundscape'
              )
            }
            className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
          >
            Open {selectedAct === 'act3' ? 'Act III' : selectedAct === 'act2' ? 'Act II' : 'Act I'} plan
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              4-Note Motif Audition (Web Audio Synth)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Preview Toby Reed&apos;s canon theme (&ldquo;Doo&mdash;do&mdash;dee&mdash;dum&rdquo; &middot; D4&ndash;A4&ndash;F#4&ndash;E4) evolving across time, plus Calder Vail&apos;s Loop 1 pause chime.
            </p>
          </div>
          {activeMotif && (
            <span className="text-xs font-medium text-slate-700 whitespace-nowrap">
              Playing {MOTIF_PRESETS.find((p) => p.id === activeMotif)?.label}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 pt-1">
          {MOTIF_PRESETS.map((preset) => {
            const isPlaying = activeMotif === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePlayMotif(preset.id)}
                aria-pressed={isPlaying}
                className={`flex flex-col items-start rounded-md border px-3 py-2.5 text-left transition-colors ${
                  isPlaying
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-slate-50/60 text-slate-900 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <span className="inline-flex w-full items-center justify-between gap-2 text-xs font-semibold">
                  <span className="truncate">{preset.label}</span>
                  <Volume2
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isPlaying ? 'text-white' : 'text-slate-500'
                    }`}
                    aria-hidden="true"
                  />
                </span>
                <span
                  className={`mt-1 text-[11px] leading-snug ${
                    isPlaying ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {preset.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-900">
            {selectedAct === 'act3'
              ? 'Act III Cue Sheet (Crater-01)'
              : selectedAct === 'act2'
                ? 'Act II Cue Sheet (New Babel)'
                : 'Act I Cue Sheet (Geode-Hearth)'}
          </h3>
          <div
            role="group"
            aria-label="Filter soundscape cues by zone"
            className="inline-flex flex-wrap items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start shrink-0"
          >
            {ZONE_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setZoneFilter(tab.id)}
                aria-pressed={zoneFilter === tab.id}
                className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  zoneFilter === tab.id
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
                <th className="px-4 py-3 whitespace-nowrap">Zone / Cue</th>
                <th className="px-4 py-3 whitespace-nowrap">Group</th>
                <th className="px-4 py-3">Instrument Palette</th>
                <th className="px-4 py-3">Stem &amp; Foley Behavior</th>
                <th className="px-4 py-3">Loop &amp; Act Evolution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleCues.map((cue) => (
                <tr key={cue.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap align-top">
                    {cue.zone}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap align-top">
                    {cue.groupLabel}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 leading-relaxed align-top">
                    {cue.palette}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed align-top">
                    {cue.stems}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 leading-relaxed align-top">
                    {cue.evolution}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            5-Stem Adaptive Architecture (Replay Freshness)
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Drop-in <code className="font-mono text-[11px] bg-slate-100 px-1 py-0.5 rounded text-slate-800">.ogg</code> +{' '}
            <code className="font-mono text-[11px] bg-slate-100 px-1 py-0.5 rounded text-slate-800">.tres</code> tagging (<code className="font-mono text-[11px] bg-slate-100 px-1 py-0.5 rounded text-slate-800">loop_min</code> / <code className="font-mono text-[11px] bg-slate-100 px-1 py-0.5 rounded text-slate-800">requires_flag</code>) lets new melodies and Accent-Pack leads grow across 10+ replays without rewriting scenes.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Layer</th>
                <th className="px-4 py-3">Musical &amp; Ambience Role</th>
                <th className="px-4 py-3">Replay &amp; Track Expansion Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ADAPTIVE_AUDIO_STEMS.map((row) => (
                <tr key={row.stem} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                    {row.stem}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {row.role}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 leading-relaxed">
                    {row.expansionRule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Loop 1 &rarr; Loop 10+ Audio Drift Progression
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Deliberately leaves empty melody pools and dormant harmonic stems so every playthrough through Loop 10+ reveals a new sonic layer.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Loop</th>
                <th className="px-4 py-3 whitespace-nowrap">Tone</th>
                <th className="px-4 py-3">Active Drift &amp; Layer Shift</th>
                <th className="px-4 py-3">Expansion Slot Unlocked</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {LOOP_AUDIO_DRIFT_LADDER.map((stage) => (
                <tr key={stage.loopBand} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                    {stage.loopBand}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-700 whitespace-nowrap">
                    {stage.read}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {stage.mixShift}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 leading-relaxed">
                    {stage.expansionHook}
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
