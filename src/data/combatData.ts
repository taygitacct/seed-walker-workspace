export interface TargetingModeSpec {
  id: 'soft-lock' | 'action-aim';
  label: string;
  badge: string;
  summary: string;
  strengths: string;
  feel: string;
}

export const TARGETING_MODES: TargetingModeSpec[] = [
  {
    id: 'soft-lock',
    label: 'Classic Soft Lock-On (AQ3D Style)',
    badge: 'Default',
    summary:
      'Gently locks onto the nearest threat in front with clean Tab/click cycling and readable telegraph dodging.',
    strengths: 'Relaxed endless loops, effortless weapon switching, crisp Chrono-Pause queuing.',
    feel: 'Approachable MMO-action rhythm',
  },
  {
    id: 'action-aim',
    label: 'Free Action Aim Mode',
    badge: 'Optional Toggle',
    summary:
      'Cursor and facing directional swings with manual projectile leading and tighter positional cleave control.',
    strengths: 'Skill-expressive spacing, multi-target sweeps, bonus Chrono-Charge on weak-point hits.',
    feel: 'Tactile ARPG precision',
  },
];

export interface WeaponFamilySpec {
  id: string;
  family: string;
  role: string;
  masteryPerks: string;
  vehicleEcho: string;
}

export const WEAPON_FAMILIES: WeaponFamilySpec[] = [
  {
    id: 'heavy-blade',
    family: 'Heavy Blade / Pick-Axe',
    role: 'Wide cleaves, stagger, ore-breaking armor shred',
    masteryPerks: 'Interrupt window, shockwave slam, faster cancel recovery',
    vehicleEcho: 'Drill-Tank ramming bore & slam',
  },
  {
    id: 'dual-daggers',
    family: 'Dual Daggers / Shard-Blades',
    role: 'Rapid crit/bleed chains, agile side-steps',
    masteryPerks: 'Extended dodge i-frames, combo tempo, Chrono per crit',
    vehicleEcho: 'Starfighter rapid twin-blasters',
  },
  {
    id: 'polearm',
    family: 'Polearm / Halberd',
    role: 'Sweeping control, reach, lunge counters',
    masteryPerks: 'Piercing dash, knockback arcs, bonus vs. lunging foes',
    vehicleEcho: 'Hydro-Sub harpoon & sweep pulse',
  },
  {
    id: 'wrench-hammer',
    family: 'Tool-Wrench / Blunt Hammer',
    role: 'Shield-breaks, gadgets, Micro-Rewind utility',
    masteryPerks: 'Faster deployables, longer stun, brief bridge/shield patches',
    vehicleEcho: 'Drill-Tank repair & seismic thump',
  },
  {
    id: 'crystal-focus',
    family: 'Crystal Focus / Staff',
    role: 'Ranged elemental/spore arts, P.I.P. tether bursts',
    masteryPerks: 'Extra Chrono-Pause queue slot, Era primer bursts, beam splits',
    vehicleEcho: 'Airship / Starfighter plasma volleys',
  },
  {
    id: 'ranged-bow',
    family: 'Bow / Bolt-Launcher / Thrown',
    role: 'Manual or soft-locked arrows, bolts & boomerangs at mid-to-long range',
    masteryPerks: 'Weak-point crits, piercing volleys, ricochet bolts & ammo-free basic shots',
    vehicleEcho: 'Airship / Starfighter wing-mounted rail-darts',
  },
  {
    id: 'offhand-lantern',
    family: 'Shield / Era-Lantern (Off-Hand)',
    role: 'Parry timing & Past/Present/Future combat swaps',
    masteryPerks: 'Wider perfect-guard, Era-combo primer, reflective arcs',
    vehicleEcho: 'Vehicle energy deflector & Era pulse',
  },
];

export interface AntiSupermanPillar {
  title: string;
  rule: string;
}

export const ANTI_SUPERMAN_PILLARS: AntiSupermanPillar[] = [
  {
    title: 'Derived Threat Formula',
    rule: 'Enemy threat derives from ExpectedHeroPower (mastery × expected gear pool) ÷ TargetRatio—so normal progression matches the documented Loop 1–1,000 table.',
  },
  {
    title: 'Grinder Freedom Per Tier',
    rule: 'Because threat tracks expected loop progression rather than punishing you for leveling, grinding hard genuinely lets you feel “god-tier” inside a tier or boss.',
  },
  {
    title: 'Behavioral Escalation',
    rule: 'Loop 2+ Weather buffs, Loop 3 Era resistances, and Loop 4+ Architect pause-counters reward skill over raw stat sponges.',
  },
  {
    title: 'Horizontal Style Ownership',
    rule: 'High ranks unlock cancel windows, extra Chrono-Pause queue slots, refunds, and subtle tri-circle sprite/voxel trail flair.',
  },
];

