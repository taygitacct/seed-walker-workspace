import {
  ACCENT_PACKS,
  ENEMY_HOLDS,
  FRIENDLY_CAMPS,
  GATE_ANCHORS,
  SIDE_TOWNS,
  type AccentPackName,
  type EnemyHoldSpec,
  type FriendlyCampSpec,
  type FrontierNodeKind,
  type GateAnchorSpec,
  type SideTownSpec,
} from '../data/frontierData';

export interface FrontierMapNode {
  id: string;
  label: string;
  shortCode: string;
  kind: FrontierNodeKind;
  x: number; // 0..1000 SVG space
  y: number; // 0..1000 SVG space
  nearGate?: 'G-A' | 'G-B' | 'G-C';
  residents?: string[];
  morphLabel?: string;
  morphDesc?: string;
  accentPack?: AccentPackName;
  detailLine: string;
  secondaryLine: string;
}

export interface FrontierSeedLayout {
  seedNumber: number;
  globalAccent: AccentPackName;
  rotationDeg: number;
  nodes: FrontierMapNode[];
}

function hashSeed(n: number): number {
  let x = Math.abs(Math.floor(n)) + 0x9e3779b9;
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  return (x ^ (x >>> 16)) >>> 0;
}

function makeSeededRng(seed: number): () => number {
  let s = hashSeed(seed);
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function polarToSvg(angleDeg: number, radiusPct: number): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const r = (radiusPct / 100) * 445;
  return {
    x: Math.round((500 + Math.cos(rad) * r) * 10) / 10,
    y: Math.round((500 + Math.sin(rad) * r) * 10) / 10,
  };
}

export function distanceBetween(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function rollFrontierSeed(seedNumber: number): FrontierSeedLayout {
  const rng = makeSeededRng(seedNumber);
  const rotationDeg = Math.round(rng() * 360);
  const globalAccent = ACCENT_PACKS[Math.floor(rng() * ACCENT_PACKS.length)];

  const nodes: FrontierMapNode[] = [
    {
      id: 'geode-hearth',
      label: 'Geode-Hearth',
      shortCode: 'HUB',
      kind: 'hub',
      x: 500,
      y: 500,
      accentPack: globalAccent,
      detailLine: 'Fixed core layout across all Loops — warm bridge, plaza, Forge, Flagon & Inn.',
      secondaryLine: 'Residents: Bram, Saffron, Old Man Orin, Vex & Lady Vespera (pop-up).',
    },
  ];

  // Gate anchors rotate together cleanly so the 2.4km basin reshuffles per Seed
  const gatePositions = new Map<GateAnchorSpec['id'], { x: number; y: number; angle: number }>();
  for (const gate of GATE_ANCHORS) {
    const angle = (gate.baseAngleDeg + rotationDeg + (rng() - 0.5) * 14) % 360;
    const radius = Math.min(91, Math.max(70, gate.baseRadiusPct + (rng() - 0.5) * 6));
    const pos = polarToSvg(angle, radius);
    gatePositions.set(gate.id, { ...pos, angle });
    nodes.push({
      id: gate.id,
      label: gate.name,
      shortCode: gate.id,
      kind: 'gate',
      x: pos.x,
      y: pos.y,
      nearGate: gate.id,
      detailLine: 'Monumental dungeon entrance plaza with diegetic run-setup console.',
      secondaryLine: 'High enemy-hold density rings this threshold.',
    });
  }

  // 4 Side towns: drastically randomized positions & layout morphs, constant residents!
  for (const town of SIDE_TOWNS as SideTownSpec[]) {
    const angle = (town.baseAngleDeg + rotationDeg + (rng() - 0.5) * 42) % 360;
    const radius = Math.min(60, Math.max(36, town.baseRadiusPct + (rng() - 0.5) * 14));
    const pos = polarToSvg(angle, radius);
    const morph = town.layoutMorphs[Math.floor(rng() * town.layoutMorphs.length)];
    const accent = ACCENT_PACKS[Math.floor(rng() * ACCENT_PACKS.length)];

    nodes.push({
      id: town.id,
      label: town.name,
      shortCode: town.name.slice(0, 2).toUpperCase(),
      kind: 'town',
      x: pos.x,
      y: pos.y,
      residents: town.residents,
      morphLabel: `Layout ${morph.code} · ${morph.name}`,
      morphDesc: morph.desc,
      accentPack: accent,
      detailLine: `${town.subtitle} — ${town.biome}.`,
      secondaryLine: `Unlocks: ${town.unlocks}`,
    });
  }

  // 7 Friendly camps
  for (const camp of FRIENDLY_CAMPS as FriendlyCampSpec[]) {
    let pos: { x: number; y: number };
    if (camp.nearGate && gatePositions.has(camp.nearGate)) {
      const g = gatePositions.get(camp.nearGate)!;
      const offsetAngle = g.angle + (rng() > 0.5 ? 18 : -18);
      pos = polarToSvg(offsetAngle, 64 + (rng() - 0.5) * 6);
    } else {
      const angle = (camp.baseAngleDeg + rotationDeg + (rng() - 0.5) * 28) % 360;
      const radius = Math.min(66, Math.max(22, camp.baseRadiusPct + (rng() - 0.5) * 10));
      pos = polarToSvg(angle, radius);
    }
    nodes.push({
      id: camp.id,
      label: camp.name,
      shortCode: camp.code,
      kind: 'camp',
      x: pos.x,
      y: pos.y,
      nearGate: camp.nearGate,
      residents: [camp.keeper],
      detailLine: camp.facilities,
      secondaryLine: `Seed twist: ${camp.seedTwist}`,
    });
  }

  // 7 Enemy holds — intentionally clustered tightly near G-A / G-B / G-C on distinct angular slots!
  const gateHoldCounts = new Map<string, number>();
  const gateHoldTotals = new Map<string, number>();
  for (const hold of ENEMY_HOLDS as EnemyHoldSpec[]) {
    if (hold.nearGate) {
      gateHoldTotals.set(hold.nearGate, (gateHoldTotals.get(hold.nearGate) ?? 0) + 1);
    }
  }

  for (const hold of ENEMY_HOLDS as EnemyHoldSpec[]) {
    let pos: { x: number; y: number };
    if (hold.nearGate && gatePositions.has(hold.nearGate)) {
      const g = gatePositions.get(hold.nearGate)!;
      const idx = gateHoldCounts.get(hold.nearGate) ?? 0;
      const total = gateHoldTotals.get(hold.nearGate) ?? 1;
      gateHoldCounts.set(hold.nearGate, idx + 1);

      // Spread evenly around the gate ring (inward/side arcs so they stay well inside the 1000x1000 viewBox)
      const baseDir = ((g.angle + 180) * Math.PI) / 180;
      const spreadDeg = total === 1 ? 0 : total === 2 ? (idx === 0 ? -55 : 55) : (idx - 1) * 108;
      const slotAngle = baseDir + (spreadDeg * Math.PI) / 180 + (rng() - 0.5) * 0.25;
      const dist = 66 + rng() * 14;
      pos = {
        x: Math.max(76, Math.min(924, Math.round((g.x + Math.cos(slotAngle) * dist) * 10) / 10)),
        y: Math.max(76, Math.min(924, Math.round((g.y + Math.sin(slotAngle) * dist) * 10) / 10)),
      };
    } else {
      const angle = (hold.baseAngleDeg + rotationDeg + (rng() - 0.5) * 26) % 360;
      const radius = Math.min(48, Math.max(28, hold.baseRadiusPct + (rng() - 0.5) * 8));
      pos = polarToSvg(angle, radius);
    }

    nodes.push({
      id: hold.id,
      label: hold.name,
      shortCode: hold.code,
      kind: 'hold',
      x: pos.x,
      y: pos.y,
      nearGate: hold.nearGate,
      detailLine: `Garrison: ${hold.garrison}. ${hold.architecture}.`,
      secondaryLine: `Loot: ${hold.loot}`,
    });
  }

  // Deterministic pairwise relaxation to keep labels clean without pulling holds away from their gate
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 1; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const d = distanceBetween(a, b);
        const minDist = a.kind === 'gate' || b.kind === 'gate' ? 58 : 54;
        if (d < minDist && d > 0.01) {
          const push = (minDist - d) / 2;
          const ux = (b.x - a.x) / d;
          const uy = (b.y - a.y) / d;
          if (a.kind !== 'gate') {
            a.x = Math.max(76, Math.min(924, Math.round((a.x - ux * push) * 10) / 10));
            a.y = Math.max(76, Math.min(924, Math.round((a.y - uy * push) * 10) / 10));
          }
          if (b.kind !== 'gate') {
            b.x = Math.max(76, Math.min(924, Math.round((b.x + ux * push) * 10) / 10));
            b.y = Math.max(76, Math.min(924, Math.round((b.y + uy * push) * 10) / 10));
          }
        }
      }
    }
    // Re-clamp gate-linked holds inside their threat ring radius
    for (const node of nodes) {
      if (node.kind === 'hold' && node.nearGate && gatePositions.has(node.nearGate)) {
        const g = gatePositions.get(node.nearGate)!;
        const d = distanceBetween(node, g);
        if (d > 96) {
          const scale = 96 / d;
          node.x = Math.round((g.x + (node.x - g.x) * scale) * 10) / 10;
          node.y = Math.round((g.y + (node.y - g.y) * scale) * 10) / 10;
        }
      }
    }
  }

  return {
    seedNumber,
    globalAccent,
    rotationDeg,
    nodes,
  };
}
