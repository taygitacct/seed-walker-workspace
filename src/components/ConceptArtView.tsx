import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import {
  ACT1_CONCEPT_ART,
  type ConceptArtItem,
  type ConceptCategory,
} from '../data/conceptArtData';
import {
  ACT1_CREATURES,
  ARCHITECT_REVEAL_STAGES,
  DISPLACED_WEATHER_STATES,
  DUNGEON_ENTRANCES,
  UNBOUND_UNLOCKS,
} from '../data/canonData';
import { Act1FrontierSection } from './Act1FrontierSection';

interface ConceptArtViewProps {
  onOpenDocument: (docId: string) => void;
}

type ConceptFilter = 'all' | ConceptCategory;

function ConceptImage({
  item,
  className = '',
  inLightbox = false,
}: {
  item: ConceptArtItem;
  className?: string;
  inLightbox?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const isPortrait = item.aspect === 'portrait';
  const isSquare = item.aspect === 'square';

  if (failed) {
    return (
      <div
        className={`flex ${isPortrait ? 'aspect-[3/4] max-h-[600px] mx-auto' : isSquare ? 'aspect-square max-h-[600px] mx-auto' : 'aspect-video'} w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-800 via-slate-900 to-cyan-950/60 px-6 text-center text-slate-200 ${className}`}
      >
        <ImageIcon className="h-6 w-6 text-amber-400/80" aria-hidden="true" />
        <span className="font-display text-sm font-semibold">{item.title}</span>
        <span className="text-xs text-slate-400">{item.location}</span>
      </div>
    );
  }

  return (
    <img
      src={item.imagePath}
      alt={item.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={
        isPortrait
          ? `${inLightbox ? 'max-h-[75vh]' : 'max-h-[620px]'} aspect-[3/4] mx-auto w-auto object-contain bg-slate-950 ${className}`
          : isSquare
            ? `${inLightbox ? 'max-h-[75vh]' : 'max-h-[560px]'} aspect-square mx-auto w-auto object-contain bg-slate-950 ${className}`
            : `aspect-video w-full object-cover bg-slate-900 ${className}`
      }
    />
  );
}

const FILTER_TABS: { id: ConceptFilter; label: string }[] = [
  { id: 'all', label: `All (${ACT1_CONCEPT_ART.length})` },
  {
    id: 'map',
    label: `Maps (${ACT1_CONCEPT_ART.filter((i) => i.category === 'map').length})`,
  },
  {
    id: 'streets',
    label: `Streets & Fronts (${ACT1_CONCEPT_ART.filter((i) => i.category === 'streets').length})`,
  },
  {
    id: 'wilds',
    label: `Wilds (${ACT1_CONCEPT_ART.filter((i) => i.category === 'wilds').length})`,
  },
  {
    id: 'frontier',
    label: `Towns & Holds (${ACT1_CONCEPT_ART.filter((i) => i.category === 'frontier').length})`,
  },
  {
    id: 'creatures',
    label: `Creatures (${ACT1_CONCEPT_ART.filter((i) => i.category === 'creatures').length})`,
  },
  {
    id: 'gates',
    label: `Dungeon Gates (${ACT1_CONCEPT_ART.filter((i) => i.category === 'gates').length})`,
  },
  {
    id: 'instance',
    label: `Instances (${ACT1_CONCEPT_ART.filter((i) => i.category === 'instance').length})`,
  },
  {
    id: 'dungeon',
    label: `Dungeons (${ACT1_CONCEPT_ART.filter((i) => i.category === 'dungeon').length})`,
  },
  {
    id: 'bosses',
    label: `World Bosses (${ACT1_CONCEPT_ART.filter((i) => i.category === 'bosses').length})`,
  },
  {
    id: 'act2',
    label: `Act II · Overworld (${ACT1_CONCEPT_ART.filter((i) => i.category === 'act2').length})`,
  },
  {
    id: 'act3',
    label: `Act III · The Moon (${ACT1_CONCEPT_ART.filter((i) => i.category === 'act3').length})`,
  },
  {
    id: 'villain',
    label: `Villains & Finale (${ACT1_CONCEPT_ART.filter((i) => i.category === 'villain').length})`,
  },
  {
    id: 'jackets',
    label: `Book Jackets (${ACT1_CONCEPT_ART.filter((i) => i.category === 'jackets').length})`,
  },
  {
    id: 'ui',
    label: `UI Mockups (${ACT1_CONCEPT_ART.filter((i) => i.category === 'ui').length})`,
  },
];

export function ConceptArtView({ onOpenDocument }: ConceptArtViewProps) {
  const [filter, setFilter] = useState<ConceptFilter>('all');
  const [creatureFilter, setCreatureFilter] = useState<'all' | 'benign' | 'malevolent'>('all');
  const [selectedId, setSelectedId] = useState<string>('villain-architect-progression');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const visibleItems = useMemo(() => {
    if (filter === 'all') return ACT1_CONCEPT_ART;
    return ACT1_CONCEPT_ART.filter((item) => item.category === filter);
  }, [filter]);

  const activeIndex = useMemo(() => {
    const idx = visibleItems.findIndex((item) => item.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [visibleItems, selectedId]);

  const activeItem = visibleItems[activeIndex] ?? ACT1_CONCEPT_ART[0];

  const goPrev = () => {
    const nextIdx = (activeIndex - 1 + visibleItems.length) % visibleItems.length;
    setSelectedId(visibleItems[nextIdx].id);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % visibleItems.length;
    setSelectedId(visibleItems[nextIdx].id);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="mx-auto w-full max-w-[1260px] px-4 py-8 sm:px-6 lg:px-10 space-y-10">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-amber-700">
            Acts I, II &amp; III · Hybrid 2.5D · Godot 4 Target Look
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Concept Art &amp; Visual Plates
          </h1>
          <p className="text-sm text-slate-600 max-w-5xl">
            Godot 4 visual reference pack across Act I, Act II &amp; Act III maps, districts, wilds,
            benign &amp; malevolent creatures, world &amp; finale bosses, dungeon gates, instanced
            hubs, procedural dungeons, The Architect &amp; The Countess, novel book jackets, and UI mockups.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter concept art by category"
          className="inline-flex flex-wrap items-center gap-0.5 rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                const firstMatch =
                  tab.id === 'all'
                    ? ACT1_CONCEPT_ART[0]
                    : ACT1_CONCEPT_ART.find((i) => i.category === tab.id);
                if (firstMatch) setSelectedId(firstMatch.id);
              }}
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

      <section
        aria-label="Selected concept art preview"
        className="rounded-lg border border-slate-200 bg-white overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-8 bg-slate-950 flex items-center justify-center">
            <ConceptImage item={activeItem} />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect ${activeItem.title} fullscreen`}
              className="absolute bottom-3 right-3 inline-flex h-9 items-center gap-1.5 rounded-md bg-slate-900/80 px-3 text-xs font-medium text-white hover:bg-slate-900 transition-colors backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-white"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Expand</span>
            </button>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between p-5 space-y-4 border-t lg:border-t-0 lg:border-l border-slate-200">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {activeItem.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.variation}</span>
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {activeItem.title}
                </h2>
                <div className="mt-0.5 text-xs text-slate-500">
                  {activeItem.location} · {activeItem.weatherPhase}
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">
                {activeItem.summary}
              </p>

              <div className="space-y-0.5 text-xs border-t border-slate-100 pt-2.5">
                <div className="font-semibold text-slate-900">Wardrobe check</div>
                <p className="text-slate-600 leading-relaxed">
                  {activeItem.wardrobeNote}
                </p>
              </div>

              <div className="space-y-0.5 text-xs border-t border-slate-100 pt-2.5">
                <div className="font-semibold text-amber-800">Review question</div>
                <p className="text-slate-700 leading-relaxed">
                  {activeItem.reviewPrompt}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenDocument(activeItem.sourceDocId)}
                className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4"
              >
                Open source spec document
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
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
                <span>Next variation</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Variations Side by Side
          </h2>
          <span className="text-xs text-slate-500">
            Browse maps, streets, wilds, creatures, dungeon gates, instances, and procedural dungeons
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleItems.map((item) => {
            const isSelected = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col overflow-hidden rounded-lg border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-white'
                    : 'border-slate-200 bg-white hover:border-slate-400'
                }`}
              >
                <div className="w-full overflow-hidden bg-slate-950 flex items-center justify-center">
                  <ConceptImage
                    item={item}
                    className={`${item.aspect === 'portrait' || item.aspect === 'square' ? 'max-h-[420px]' : ''} transition-transform duration-200 group-hover:scale-[1.02]`}
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-700 tabular-nums">
                      {item.code} · {item.variation}
                    </span>
                    <span className="truncate">{item.weatherPhase}</span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.summary}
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
              Act I Wilds Bestiary (Benign &amp; Malevolent)
            </h2>
            <p className="text-xs text-slate-500">
              Hybrid 2.5D sprite silhouettes tied directly to food recipes, crafting mats, and Diablo-style drops
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Filter creatures by temperament"
              className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5"
            >
              {(['all', 'benign', 'malevolent'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setCreatureFilter(mode)}
                  aria-pressed={creatureFilter === mode}
                  className={`rounded px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                    creatureFilter === mode
                      ? 'bg-white text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onOpenDocument('act1-bestiary-gates')}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              Read full bestiary doc
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Creature</th>
                <th className="px-4 py-3 whitespace-nowrap">Type</th>
                <th className="px-4 py-3">Visual cue &amp; habitat</th>
                <th className="px-4 py-3">Drops &amp; crafting</th>
                <th className="px-4 py-3">Behavior / role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ACT1_CREATURES.filter(
                (c) => creatureFilter === 'all' || c.temperament === creatureFilter
              ).map((creature) => (
                <tr key={creature.name} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                    {creature.name}
                  </td>
                  <td
                    className={`px-4 py-3 text-xs font-semibold capitalize whitespace-nowrap ${
                      creature.temperament === 'benign'
                        ? 'text-cyan-700'
                        : 'text-amber-800'
                    }`}
                  >
                    {creature.temperament}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {creature.visualCue} · <span className="text-slate-500">{creature.habitat}</span>
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 leading-relaxed">
                    {creature.drops}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {creature.roleOrBehavior}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4 border-t border-slate-200 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Initial Dungeon Entrances (3 Gates + Expansion Slots)
            </h2>
            <p className="text-xs text-slate-500">
              Exterior staging plazas for choosing difficulty, depth, weather drift, and Era-Shift before procedural descent
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDocument('act1-bestiary-gates')}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            Read gate specs
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Gate</th>
                <th className="px-4 py-3">Biome &amp; location</th>
                <th className="px-4 py-3">Diegetic run console</th>
                <th className="px-4 py-3">Selector options</th>
                <th className="px-4 py-3">Featured loot focus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {DUNGEON_ENTRANCES.map((gate) => (
                <tr key={gate.code} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="font-mono text-xs font-semibold text-slate-500 mr-2">
                      {gate.code}
                    </span>
                    <span className="font-medium text-slate-900">{gate.name}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {gate.biome}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 leading-relaxed">
                    {gate.consoleProp}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {gate.options}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 leading-relaxed">
                    {gate.featuredLoot}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Act1FrontierSection onOpenDocument={onOpenDocument} />

      <section className="space-y-4 border-t border-slate-200 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              The Architect &amp; The Countess · Multi-Loop Reveal
            </h2>
            <p className="text-xs text-slate-500">
              Calder Vail escalates from silent chalk marks (Loop 1) to The White Atrium (Loop 6+)—until Loop 10+ awakens The Countess
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDocument('architect-villain')}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            Read full villain dossier
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Stage</th>
                <th className="px-4 py-3 whitespace-nowrap">Presence</th>
                <th className="px-4 py-3">In-game clues &amp; interference</th>
                <th className="px-4 py-3">Player realization</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ARCHITECT_REVEAL_STAGES.map((stage) => (
                <tr key={stage.loop} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                    {stage.loop}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-amber-800 whitespace-nowrap">
                    {stage.presence}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {stage.clues}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 leading-relaxed">
                    {stage.playerShift}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Unbound Tier unlock</th>
                <th className="px-4 py-3">What opens after confronting Calder Vail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {UNBOUND_UNLOCKS.map((row) => (
                <tr key={row.pillar} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 text-xs font-semibold text-slate-900 whitespace-nowrap">
                    {row.pillar}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 leading-relaxed">
                    {row.highlights}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4 border-t border-slate-200 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Displaced Weather System (Loop 2+ Unlock)
            </h2>
            <p className="text-xs text-slate-500">
              Dormant during Loop 1 · Kicks in after the first playthrough as temporal drift grows
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDocument('loops-inventory')}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            Read full weather rules
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3 whitespace-nowrap">Weather state</th>
                <th className="px-4 py-3 whitespace-nowrap">Unlocks</th>
                <th className="px-4 py-3">Visual &amp; audio mood</th>
                <th className="px-4 py-3">Gameplay effect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {DISPLACED_WEATHER_STATES.map((state) => (
                <tr key={state.name} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                    {state.name}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                    {state.unlock}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                    {state.visual}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 leading-relaxed">
                    {state.effect}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Concept art preview: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/92 p-4 sm:p-8"
        >
          <div className="relative z-10 w-full max-w-6xl space-y-4">
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <span className="font-mono text-xs text-slate-400 tabular-nums mr-2">
                  {activeItem.code} · {activeItem.variation}
                </span>
                <span className="font-display text-base font-bold truncate">
                  {activeItem.title}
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

            <div className="overflow-hidden rounded-lg border border-white/10 bg-black flex items-center justify-center">
              <ConceptImage item={activeItem} inLightbox />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                {activeItem.summary}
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
