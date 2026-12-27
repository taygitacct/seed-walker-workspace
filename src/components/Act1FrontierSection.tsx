import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  ENEMY_HOLDS,
  FRIENDLY_CAMPS,
  SIDE_TOWNS,
  type FrontierNodeKind,
} from '../data/frontierData';
import { rollFrontierSeed } from '../lib/frontierMapLogic';

interface Act1FrontierSectionProps {
  onOpenDocument: (docId: string) => void;
}

type LayerFilter = 'all' | 'town' | 'camp' | 'hold';

const LAYER_TABS: { id: LayerFilter; label: string }[] = [
  { id: 'all', label: 'All Sites' },
  { id: 'town', label: `Side Towns (${SIDE_TOWNS.length})` },
  { id: 'camp', label: `Friendly Camps (${FRIENDLY_CAMPS.length})` },
  { id: 'hold', label: `Enemy Holds (${ENEMY_HOLDS.length})` },
];

export function Act1FrontierSection({ onOpenDocument }: Act1FrontierSectionProps) {
  const [seedNumber, setSeedNumber] = useState(101);
  const [layer, setLayer] = useState<LayerFilter>('all');
  const [selectedId, setSelectedId] = useState<string>('silt-cross');

  const layout = useMemo(() => rollFrontierSeed(seedNumber), [seedNumber]);

  const visibleNodes = useMemo(() => {
    return layout.nodes.filter((node) => {
      if (layer === 'all') return true;
      if (node.kind === 'hub' || node.kind === 'gate') return true;
      return node.kind === layer;
    });
  }, [layout.nodes, layer]);

  const selectedNode =
    layout.nodes.find((n) => n.id === selectedId) ?? layout.nodes[0];

  const gateNodes = useMemo(
    () => layout.nodes.filter((n) => n.kind === 'gate'),
    [layout.nodes]
  );

  const kindMeta: Record<FrontierNodeKind, { label: string; color: string }> = {
    hub: { label: 'Main Hub (Fixed)', color: 'text-amber-800' },
    town: { label: 'Side Town (Randomized)', color: 'text-cyan-800' },
    camp: { label: 'Friendly Camp', color: 'text-emerald-800' },
    hold: { label: 'Enemy Hold', color: 'text-red-800' },
    gate: { label: 'Dungeon Gate', color: 'text-slate-900' },
  };

  return (
    <section
      id="act1-frontier-heading"
      className="space-y-6 border-t border-slate-200 pt-8 scroll-mt-20"
      aria-labelledby="act1-frontier-title"
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div className="space-y-0.5">
          <h2
            id="act1-frontier-title"
            className="font-display text-lg font-bold text-slate-900"
          >
            Act I Frontier Atlas · 4 Side Towns, 7 Camps &amp; 7 Enemy Holds
          </h2>
          <p className="text-xs text-slate-600 max-w-3xl">
            Scale target: <strong className="font-semibold text-slate-800">24 km × 24 km</strong> subterranean basin.
            Wilds pull the camera wide to frame monumental vistas and world bosses, while towns and instanced hubs zoom
            in tight to show off the articulated sprite work. Click <strong className="font-semibold text-slate-800">Roll new Seed</strong> to reshuffle side-town layouts,
            camps &amp; accent packs while keeping every resident the same—with enemy holds clustered tightly around
            G-A, G-B &amp; G-C.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSeedNumber((s) => s + 17)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-slate-900 px-3 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Roll new Seed (#{seedNumber})</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenDocument('act1-frontier')}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            Read frontier atlas spec
          </button>
        </div>
      </div>

      {/* Interactive Seed Basin Map + Inspector */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <div
            role="group"
            aria-label="Filter Act I frontier map layers"
            className="inline-flex flex-wrap items-center gap-0.5 rounded-md border border-slate-200 bg-white p-0.5"
          >
            {LAYER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLayer(tab.id)}
                aria-pressed={layer === tab.id}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  layer === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="text-xs text-slate-600 font-mono">
            Seed #{layout.seedNumber} · Basin Pack: {layout.globalAccent}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 bg-slate-950/95 p-4 flex items-center justify-center">
            <svg
              viewBox="0 0 1000 1000"
              role="img"
              aria-label={`Act I Seed #${layout.seedNumber} subterranean basin map showing Geode-Hearth, 4 side towns, 7 friendly camps, 3 dungeon gates, and 7 enemy holds`}
              className="w-full max-w-[540px] h-auto select-none"
            >
              {/* Concentric Scale Rings */}
              <circle cx="500" cy="500" r="445" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <circle cx="500" cy="500" r="325" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="6 6" />
              <circle cx="500" cy="500" r="200" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 6" />
              <circle cx="500" cy="500" r="95" fill="none" stroke="#334155" strokeWidth="1.5" />

              {/* Scale Ring Labels */}
              <text x="500" y="75" textAnchor="middle" fill="#94a3b8" fontSize="17" fontFamily="monospace" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
                24 km Basin · Outer Gate Rings
              </text>
              <text x="500" y="182" textAnchor="middle" fill="#64748b" fontSize="15" fontFamily="monospace" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
                16 km Frontier
              </text>
              <text x="500" y="308" textAnchor="middle" fill="#64748b" fontSize="14" fontFamily="monospace" stroke="#0f172a" strokeWidth="5" paintOrder="stroke">
                9 km Crossroads
              </text>

              {/* High-density Enemy Hold Threat Halos around G-A / G-B / G-C */}
              {gateNodes.map((g) => (
                <circle
                  key={`halo-${g.id}`}
                  cx={g.x}
                  cy={g.y}
                  r="95"
                  fill="rgba(220, 38, 38, 0.14)"
                  stroke="rgba(248, 113, 113, 0.35)"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
              ))}

              {/* Subtle connecting road spokes from Geode-Hearth */}
              {layout.nodes
                .filter((n) => n.kind === 'town')
                .map((t) => (
                  <line
                    key={`road-${t.id}`}
                    x1="500"
                    y1="500"
                    x2={t.x}
                    y2={t.y}
                    stroke="#334155"
                    strokeWidth="2"
                    strokeDasharray="4 6"
                  />
                ))}

              {/* Clickable Map Markers */}
              {visibleNodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                const stroke = isSelected ? '#ffffff' : '#0f172a';
                const sw = isSelected ? 4 : 2;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label} (${kindMeta[node.kind].label})`}
                    onClick={() => setSelectedId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {node.kind === 'hub' && (
                      <rect x="-18" y="-18" width="36" height="36" rx="6" fill="#f59e0b" stroke={stroke} strokeWidth={sw} />
                    )}
                    {node.kind === 'town' && (
                      <circle r="17" fill="#22d3ee" stroke={stroke} strokeWidth={sw} />
                    )}
                    {node.kind === 'camp' && (
                      <rect x="-12" y="-12" width="24" height="24" rx="12" fill="#34d399" stroke={stroke} strokeWidth={sw} />
                    )}
                    {node.kind === 'hold' && (
                      <polygon points="0,-16 15,13 -15,13" fill="#ef4444" stroke={stroke} strokeWidth={sw} />
                    )}
                    {node.kind === 'gate' && (
                      <polygon points="0,-20 20,0 0,20 -20,0" fill="#e2e8f0" stroke={stroke} strokeWidth={sw} />
                    )}
                    <text
                      y={node.kind === 'gate' ? 36 : 33}
                      textAnchor="middle"
                      fill={isSelected ? '#ffffff' : '#e2e8f0'}
                      stroke="#0f172a"
                      strokeWidth="5"
                      paintOrder="stroke"
                      fontSize="15"
                      fontWeight={isSelected ? '700' : '600'}
                    >
                      {node.shortCode}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Inspector Side Panel */}
          <div className="lg:col-span-5 p-5 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-l border-slate-200">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className={`text-xs font-semibold ${kindMeta[selectedNode.kind].color}`}>
                  {kindMeta[selectedNode.kind].label}
                  {selectedNode.nearGate ? ` · Near ${selectedNode.nearGate}` : ''}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {selectedNode.label}
                </h3>
                {selectedNode.morphLabel && (
                  <p className="text-xs font-medium text-amber-800">
                    {selectedNode.morphLabel}
                  </p>
                )}
              </div>

              {selectedNode.morphDesc && (
                <p className="text-xs text-slate-700 leading-relaxed border-l-2 border-amber-400 pl-3">
                  {selectedNode.morphDesc}
                </p>
              )}

              <div className="space-y-1 text-xs">
                <div className="font-semibold text-slate-900">Overview</div>
                <p className="text-slate-600 leading-relaxed">{selectedNode.detailLine}</p>
              </div>

              <div className="space-y-1 text-xs">
                <div className="font-semibold text-slate-900">Gameplay &amp; Loot</div>
                <p className="text-slate-600 leading-relaxed">{selectedNode.secondaryLine}</p>
              </div>

              {selectedNode.residents && selectedNode.residents.length > 0 && (
                <div className="space-y-1 text-xs border-t border-slate-100 pt-3">
                  <div className="font-semibold text-slate-900">
                    Constant Residents (Persist Across Seeds)
                  </div>
                  <ul className="space-y-1 text-slate-700">
                    {selectedNode.residents.map((res) => (
                      <li key={res}>· {res}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedNode.accentPack && (
                <div className="text-xs text-slate-500">
                  Rolled Accent Pack:{' '}
                  <span className="font-medium text-slate-800">{selectedNode.accentPack}</span>
                </div>
              )}
            </div>

            {/* Colorblind-safe Shape Legend */}
            <div className="border-t border-slate-200 pt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-slate-600">
              <span><strong className="text-amber-600">■</strong> Hub (Fixed)</span>
              <span><strong className="text-cyan-600">●</strong> Side Town</span>
              <span><strong className="text-emerald-600">●</strong> Friendly Camp</span>
              <span><strong className="text-red-600">▲</strong> Enemy Hold</span>
              <span><strong className="text-slate-400">◆</strong> Dungeon Gate</span>
              <span className="text-red-700">◌ Gate Threat Ring</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Side Towns Table */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-semibold text-slate-900">
          4 Smaller Side Towns (Same Residents · Randomized A/B/C Layouts)
        </h3>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                <th className="px-4 py-2.5 whitespace-nowrap">Town</th>
                <th className="px-4 py-2.5">Constant residents</th>
                <th className="px-4 py-2.5">Randomized layout morphs</th>
                <th className="px-4 py-2.5">Key unlocks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {SIDE_TOWNS.map((town) => {
                const live = layout.nodes.find((n) => n.id === town.id);
                return (
                  <tr
                    key={town.id}
                    onClick={() => setSelectedId(town.id)}
                    className="hover:bg-slate-50/80 cursor-pointer"
                  >
                    <td className="px-4 py-3 align-top whitespace-nowrap">
                      <div className="font-semibold text-slate-900">{town.name}</div>
                      <div className="text-slate-500 mt-0.5">{town.subtitle}</div>
                    </td>
                    <td className="px-4 py-3 align-top text-slate-700 leading-relaxed">
                      {town.residents.join(' · ')}
                    </td>
                    <td className="px-4 py-3 align-top text-slate-600 leading-relaxed">
                      <div className="font-medium text-amber-800 mb-0.5">
                        Seed #{seedNumber}: {live?.morphLabel}
                      </div>
                      {town.layoutMorphs.map((m) => `${m.code}: ${m.name}`).join(' · ')}
                    </td>
                    <td className="px-4 py-3 align-top text-slate-700 leading-relaxed">
                      {town.unlocks}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Friendly Camps + Enemy Holds Side-by-Side Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold text-slate-900">
            7 Friendly Frontier Camps
          </h3>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                  <th className="px-3 py-2.5 whitespace-nowrap">Camp</th>
                  <th className="px-3 py-2.5 whitespace-nowrap">Keeper</th>
                  <th className="px-3 py-2.5">Purpose &amp; twist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {FRIENDLY_CAMPS.map((camp) => (
                  <tr
                    key={camp.id}
                    onClick={() => setSelectedId(camp.id)}
                    className="hover:bg-slate-50/80 cursor-pointer"
                  >
                    <td className="px-3 py-2.5 align-top whitespace-nowrap">
                      <div className="font-semibold text-slate-900">
                        <span className="font-mono text-emerald-700 mr-1.5">{camp.code}</span>
                        {camp.name}
                      </div>
                      <div className="text-slate-500 mt-0.5">{camp.region}</div>
                    </td>
                    <td className="px-3 py-2.5 align-top text-slate-700 whitespace-nowrap">
                      {camp.keeper}
                    </td>
                    <td className="px-3 py-2.5 align-top text-slate-600 leading-relaxed">
                      {camp.facilities}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold text-slate-900">
            7 Enemy Camps &amp; Holds (Clustered at Dungeon Gates)
          </h3>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                  <th className="px-3 py-2.5 whitespace-nowrap">Hold</th>
                  <th className="px-3 py-2.5 whitespace-nowrap">Gate</th>
                  <th className="px-3 py-2.5">Garrison &amp; drops</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ENEMY_HOLDS.map((hold) => (
                  <tr
                    key={hold.id}
                    onClick={() => setSelectedId(hold.id)}
                    className="hover:bg-slate-50/80 cursor-pointer"
                  >
                    <td className="px-3 py-2.5 align-top whitespace-nowrap">
                      <div className="font-semibold text-slate-900">
                        <span className="font-mono text-red-700 mr-1.5">{hold.code}</span>
                        {hold.name}
                      </div>
                      <div className="text-slate-500 mt-0.5">{hold.ringLabel}</div>
                    </td>
                    <td className="px-3 py-2.5 align-top font-mono text-slate-700 whitespace-nowrap">
                      {hold.nearGate ?? 'Wilds'}
                    </td>
                    <td className="px-3 py-2.5 align-top text-slate-600 leading-relaxed">
                      <span className="text-slate-800 font-medium">{hold.garrison}.</span>{' '}
                      {hold.loot}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
