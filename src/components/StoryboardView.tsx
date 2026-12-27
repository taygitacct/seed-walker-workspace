import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import {
  ART_DIRECTION_OPTIONS,
  STORYBOARD_FRAMES,
  type StoryboardFrame,
} from '../data/storyboardData';

interface StoryboardViewProps {
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onOpenDocument: (docId: string) => void;
}

function FrameImage({
  frame,
  className = '',
}: {
  frame: StoryboardFrame;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex aspect-video w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-800 via-slate-900 to-amber-950/60 px-6 text-center text-slate-200 ${className}`}
      >
        <ImageIcon className="h-6 w-6 text-amber-400/80" aria-hidden="true" />
        <span className="font-display text-sm font-semibold">
          {frame.frameNumber}. {frame.title}
        </span>
        <span className="text-xs text-slate-400">{frame.sceneRef}</span>
      </div>
    );
  }

  return (
    <img
      src={frame.imagePath}
      alt={frame.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`aspect-video w-full object-cover bg-slate-900 ${className}`}
    />
  );
}

export function StoryboardView({
  selectedIndex,
  onSelectIndex,
  onOpenDocument,
}: StoryboardViewProps) {
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeFrame = STORYBOARD_FRAMES[selectedIndex] ?? STORYBOARD_FRAMES[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((selectedIndex + 1) % STORYBOARD_FRAMES.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex(
          (selectedIndex - 1 + STORYBOARD_FRAMES.length) % STORYBOARD_FRAMES.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, selectedIndex, onSelectIndex]);

  const goPrev = () => {
    onSelectIndex(
      (selectedIndex - 1 + STORYBOARD_FRAMES.length) % STORYBOARD_FRAMES.length
    );
  };

  const goNext = () => {
    onSelectIndex((selectedIndex + 1) % STORYBOARD_FRAMES.length);
  };

  return (
    <div className="mx-auto w-full max-w-[1260px] px-4 py-8 sm:px-6 lg:px-10 space-y-10">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-amber-700">
            Act I · Opening Sequence &amp; Entry Point
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Opening Storyboard
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Six keyframe concepts covering the player’s first moments — from the
            cold open in darkness and P.I.P. introduction through playable entry,
            Geode-Hearth arrival, starter hub stations, and Vex’s entrance.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenDocument('act1-script')}
          className="rounded-md border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap self-start shrink-0"
        >
          Open Act I screenplay
        </button>
      </header>

      <section
        aria-label="Active storyboard frame"
        className="rounded-lg border border-slate-200 bg-white overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-8 bg-slate-950">
            <FrameImage frame={activeFrame} className="lg:h-full" />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect frame ${activeFrame.frameNumber} fullscreen`}
              className="absolute bottom-3 right-3 inline-flex h-9 items-center gap-1.5 rounded-md bg-slate-900/80 px-3 text-xs font-medium text-white hover:bg-slate-900 transition-colors backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-white"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Expand</span>
            </button>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between p-6 space-y-6 border-t lg:border-t-0 lg:border-l border-slate-200">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {activeFrame.frameNumber} / 0{STORYBOARD_FRAMES.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeFrame.sceneRef}</span>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {activeFrame.title}
                </h2>
                <div className="mt-1 text-xs text-slate-500">
                  {activeFrame.shotType} · {activeFrame.visualStyle}
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {activeFrame.summary}
              </p>

              <blockquote className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs italic leading-relaxed text-slate-700">
                {activeFrame.scriptExcerpt}
              </blockquote>

              <div className="space-y-1 text-xs">
                <div className="font-semibold text-slate-900">
                  Design &amp; framing note
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {activeFrame.gameplayNote}
                </p>
              </div>

              {activeFrame.reviewNote && (
                <div className="space-y-1 text-xs border-t border-slate-100 pt-3">
                  <div className="font-semibold text-amber-800">
                    Review note
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {activeFrame.reviewNote}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-slate-900 px-3.5 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap"
              >
                <span>Next frame</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Sequence Contact Sheet
          </h2>
          <span className="text-xs text-slate-500">
            Select any frame to inspect script &amp; gameplay notes
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STORYBOARD_FRAMES.map((frame, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={frame.id}
                type="button"
                onClick={() => onSelectIndex(index)}
                aria-pressed={isSelected}
                className={`group flex flex-col overflow-hidden rounded-lg border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-white'
                    : 'border-slate-200 bg-white hover:border-slate-400'
                }`}
              >
                <div className="w-full overflow-hidden bg-slate-950">
                  <FrameImage
                    frame={frame}
                    className="transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-700 tabular-nums">
                      {frame.frameNumber}
                    </span>
                    <span className="truncate">{frame.visualStyle}</span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {frame.title}
                  </h3>
                  <p className="text-xs text-slate-500 truncate">
                    {frame.sceneRef} · {frame.shotType}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-4 border-t border-slate-200 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Locked Direction: Hybrid 2.5D on Godot 4
            </h2>
            <p className="text-xs text-slate-500">
              3D voxel worlds &amp; instanced hubs paired with multi-view normal-mapped “3D” sprites
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDocument('godot4-tech-plan')}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            Open Godot 4 tech plan
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ART_DIRECTION_OPTIONS.map((option) => (
            <div
              key={option.id}
              className="rounded-lg border border-slate-200 bg-white p-5 space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {option.label}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {option.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Storyboard frame ${activeFrame.frameNumber}: ${activeFrame.title}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/92 p-4 sm:p-8"
        >
          <div className="relative z-10 w-full max-w-6xl space-y-4">
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <span className="font-mono text-xs text-slate-400 tabular-nums mr-2">
                  {activeFrame.frameNumber} / 0{STORYBOARD_FRAMES.length}
                </span>
                <span className="font-display text-base font-bold truncate">
                  {activeFrame.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 shrink-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden rounded-lg border border-white/10 bg-black">
              <FrameImage frame={activeFrame} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                {activeFrame.summary}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/20"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-white px-3 text-xs font-medium text-slate-900 hover:bg-slate-200"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Dismiss fullscreen preview"
            onClick={() => setLightboxOpen(false)}
            className="absolute inset-0 z-0"
          />
        </div>
      )}
    </div>
  );
}
