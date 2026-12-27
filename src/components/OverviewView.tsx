import { ArrowUpRight } from 'lucide-react';
import { ACT_LAYERS, CONTINUITY_NOTES } from '../data/canonData';
import { WORKSPACE_DOCUMENTS } from '../data/documents';
import { STORYBOARD_FRAMES } from '../data/storyboardData';

interface OverviewViewProps {
  totalWords: number;
  editedCount: number;
  onOpenDocument: (docId: string) => void;
  onOpenStoryboard: (frameIndex?: number) => void;
}

export function OverviewView({
  totalWords,
  editedCount,
  onOpenDocument,
  onOpenStoryboard,
}: OverviewViewProps) {
  return (
    <div className="mx-auto w-full max-w-[1160px] px-4 py-8 sm:px-6 lg:px-10 space-y-10">
      <section className="space-y-4 border-b border-slate-200 pb-8">
        <div className="text-xs font-semibold text-slate-500">
          Project Bible · Master Index
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 headline-balance max-w-3xl">
          Project: Seed-Walker
        </h1>
        <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
          A multi-hour movie-game script and rogue-lite voxel sandbox spanning
          three vertical simulation layers — the Underworld, the Overworld, and
          the Moon — ending in a 60-second Seed Migration where only equipped
          gear and your active backpack carry over into the next Seed.
        </p>

        <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-slate-200">
          <div>
            <div className="text-2xl font-display font-bold text-slate-900 tabular-nums">
              {WORKSPACE_DOCUMENTS.length}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">Workspace documents</div>
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-slate-900 tabular-nums">
              {totalWords > 0 ? totalWords.toLocaleString() : '—'}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">Total words indexed</div>
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-slate-900 tabular-nums">
              33
            </div>
            <div className="text-xs text-slate-500 mt-0.5">Sprite prompt sheets</div>
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-slate-900 tabular-nums">
              {editedCount}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">Locally edited files</div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Opening Storyboard
          </h2>
          <button
            type="button"
            onClick={() => onOpenStoryboard(0)}
            className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
          >
            Review full storyboard (6 frames)
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {STORYBOARD_FRAMES.map((frame, index) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => onOpenStoryboard(index)}
              className="group overflow-hidden rounded-md border border-slate-200 bg-white text-left hover:border-slate-400 transition-colors focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <img
                src={frame.imagePath}
                alt={frame.alt}
                referrerPolicy="no-referrer"
                className="aspect-video w-full object-cover bg-slate-900 transition-transform duration-200 group-hover:scale-[1.03]"
              />
              <div className="px-2.5 py-2">
                <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                  {frame.frameNumber}
                </div>
                <div className="text-xs font-medium text-slate-900 truncate">
                  {frame.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Three-Act Vertical Architecture
          </h2>
          <span className="text-xs text-slate-500">
            The Great Compression · Sector 01 vertical alignment
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ACT_LAYERS.map((layer) => (
            <div
              key={layer.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={`font-semibold ${layer.accentClass}`}>
                    {layer.number} · {layer.genre}
                  </span>
                  <span className="text-slate-500">{layer.layerName}</span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {layer.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 mt-1">
                    {layer.elevatorMarker}
                  </p>
                </div>

                <dl className="space-y-2 border-t border-slate-100 pt-3 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">Main hub</dt>
                    <dd className="font-medium text-slate-900 text-right">{layer.hub}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">Side zones</dt>
                    <dd className="text-slate-700 text-right">
                      {layer.sideLocations.join(', ')}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">Vehicle form</dt>
                    <dd className="font-medium text-slate-900 text-right">
                      {layer.vehicleForm}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">Act boss</dt>
                    <dd className="text-slate-700 text-right">{layer.boss}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-4 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => onOpenDocument(layer.scriptDocId)}
                  className="inline-flex items-center gap-1 text-slate-900 hover:underline whitespace-nowrap"
                >
                  <span>Screenplay</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDocument(layer.expansionDocId)}
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap"
                >
                  <span>Side zones</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDocument(layer.spriteDocId)}
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap"
                >
                  <span>Sprites</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Open Decisions & Continuity Notes
          </h2>
          <span className="text-xs text-slate-500">
            Flagged directly from the attached documents
          </span>
        </div>

        <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white">
          {CONTINUITY_NOTES.map((note) => (
            <div
              key={note.title}
              className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 px-5 py-4"
            >
              <div className="space-y-1 max-w-3xl">
                <h3 className="text-sm font-semibold text-slate-900">
                  {note.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {note.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenDocument(note.docId)}
                className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap shrink-0 self-start"
              >
                Open source
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
