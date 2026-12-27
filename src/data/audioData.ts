export type SoundscapeZoneGroup =
  | 'hub'
  | 'instance'
  | 'wilds'
  | 'gate'
  | 'dungeon'
  | 'stings';

export interface SoundscapeCue {
  id: string;
  group: SoundscapeZoneGroup;
  groupLabel: string;
  zone: string;
  palette: string;
  stems: string;
  evolution: string;
}

export const ACT1_SOUNDSCAPE_CUES: SoundscapeCue[] = [
  {
    id: 'hub-bridge',
    group: 'hub',
    groupLabel: 'Hub & Streets',
    zone: 'Grand Entry Bridge & Gatehouse (T-A)',
    palette: 'Nylon lute, cave-flute, waterfall shimmer',
    stems: 'Bed: River mist · Core: Warm harp · Melody: Geode-Hearth A/B/C',
    evolution: 'Loop 2+ layers warm rain; Act II evolves chords to Rhodes/street beat.',
  },
  {
    id: 'hub-market',
    group: 'hub',
    groupLabel: 'Hub & Streets',
    zone: 'Market Alley & Hub Fronts (T-B / T-D)',
    palette: 'Marimba, light hand-percussion, crowd murmur',
    stems: 'Bed: Bustle & cloth snaps · Melody: Faint lute spill from Flagon',
    evolution: 'Accent-Pack swaps marimba for bowed glass in Crystal Biome seeds.',
  },
  {
    id: 'hub-forge',
    group: 'hub',
    groupLabel: 'Hub & Streets',
    zone: 'Bram’s Forge & Vehicle Bay (T-C)',
    palette: 'Low warm brass, anvil pulse, bellows, coolant drip',
    stems: 'Bed: Hearth & iron rail · Rhythm: Synced hammer ticks',
    evolution: 'Present Era-Shift leaks subtle drill-turbine resonance under the street.',
  },
  {
    id: 'hub-plaza',
    group: 'hub',
    groupLabel: 'Hub & Streets',
    zone: 'Civic Plaza & Tri-Circle Door (T-E)',
    palette: 'Crystal celesta, airy reverb, reflecting basin drops',
    stems: 'Strips crowd drums to reveal sparse high glass harmonics',
    evolution: 'Loop 3+ adds Calder Vail’s quiet silhouette low-pass hush.',
  },
  {
    id: 'inst-flagon',
    group: 'instance',
    groupLabel: 'Instanced Hubs',
    zone: 'The Amber Flagon (I-A / I-B)',
    palette: 'Crackling hearth, stoneware mugs, corner lute',
    stems: 'Doorway LPF ducks cavern · Lute plays 4-note melody variants',
    evolution: 'Loop 2+ Storm Vents adds rain lash, ceiling fan, & sub-pipe hum.',
  },
  {
    id: 'inst-inn',
    group: 'instance',
    groupLabel: 'Instanced Hubs',
    zone: 'The Hollow Geode Inn',
    palette: 'Warm amethyst drone, slow harp, quiet breathing',
    stems: 'Soft restorative pad with dream-vignette swell hooks',
    evolution: 'Present Era-Shift leaks a faint elevator chime through stone.',
  },
  {
    id: 'inst-bay',
    group: 'instance',
    groupLabel: 'Instanced Hubs',
    zone: 'The Trestle Pit (Vehicle Bay)',
    palette: 'Echoing stone-steel bay, hydraulic hiss, rover hum',
    stems: 'Industrial percussion enters softly while customizing Drill-Tank',
    evolution: 'Future Era-Shift adds crisp turbine whine & clean sonar pings.',
  },
  {
    id: 'wilds-spore',
    group: 'wilds',
    groupLabel: 'Wilds',
    zone: 'Spore-Trail & Spore-Mire (W-A)',
    palette: 'Open marimba, gentle woodwind, shallow weir trickle',
    stems: 'Spacious bed keeping Weir-Strider & Spore-Hound cues sharp',
    evolution: 'Monsoon swaps trickle for diagonal downpour & frog/spore swells.',
  },
  {
    id: 'wilds-rail',
    group: 'wilds',
    groupLabel: 'Wilds',
    zone: 'Rail Overlook & Cinder-Shelf (W-B)',
    palette: 'Plucked steel dulcimer, steam vents, timber creaks',
    stems: 'Dry canyon reverb · Burrower rumble cuts underneath',
    evolution: 'Crystal spire seeds blend in high glass harmonics automatically.',
  },
  {
    id: 'gate-maw',
    group: 'gate',
    groupLabel: 'Dungeon Gates',
    zone: 'The Basalt Maw (G-A · Mine)',
    palette: 'Chasm wind, distant waterfalls, brass winch & bell',
    stems: 'Diegetic console: winch ratchet + deep signal bell on launch',
    evolution: 'Abyssal/Apex difficulty deepens brass resonance.',
  },
  {
    id: 'gate-weir',
    group: 'gate',
    groupLabel: 'Dungeon Gates',
    zone: 'The Sunken Weir Arch (G-B · Catacombs)',
    palette: 'Lapping dark water, hollow reed swell, stone dial',
    stems: 'Diegetic console: heavy carved stone grind + soft chime lock',
    evolution: 'Storm modifiers ripple rain across the entire basin bed.',
  },
  {
    id: 'gate-bulkhead',
    group: 'gate',
    groupLabel: 'Dungeon Gates',
    zone: 'The Split-Bulkhead Descent (G-C · Vault)',
    palette: 'Coolant roar, buried sine hum, brass pressure dial',
    stems: 'Diegetic console: pressurized click + hydraulic blast hiss',
    evolution: 'Loop 3+ layers brief terminal voice override from The Architect.',
  },
  {
    id: 'dung-mine',
    group: 'dungeon',
    groupLabel: 'Dungeons',
    zone: 'Crystal-Vein Mine (D-D)',
    palette: 'Dulcimer ostinato, pickaxe echoes, crystalline glint',
    stems: '4-stem intensity ramp from quiet explore → Rail-Burrower ambush',
    evolution: 'Rotates A/B/C dungeon phrase stems every fresh procedural entry.',
  },
  {
    id: 'dung-catacombs',
    group: 'dungeon',
    groupLabel: 'Dungeons',
    zone: 'Submerged Fungal Catacombs (D-E)',
    palette: 'Wading ripples, hollow bass reeds, pulsing spore mist',
    stems: 'Low stone pulse wakes as Ruin-Sentinels step out of fog',
    evolution: 'Misplaced Monsoon swells echo drips & wet-floor acoustics.',
  },
  {
    id: 'dung-vault',
    group: 'dungeon',
    groupLabel: 'Dungeons',
    zone: 'Lower Vault / Sub-Level B (D-F)',
    palette: 'Stone drone morphing into titanium hum & coolant hiss',
    stems: 'Clean sci-fi synth pulse peeks out near tri-circle bulkheads',
    evolution: 'Leak-Wraith encounters spark static bursts & radio detune.',
  },
  {
    id: 'sting-loot',
    group: 'stings',
    groupLabel: 'Stings & Motifs',
    zone: 'Loot Drop Tier Stings',
    palette: 'Clink → Crystal → Dissonance → Bell → Tri-Circle Chord',
    stems: 'Normal / Magic / Cursed / Unique / Sovereign distinct silhouettes',
    evolution: 'Sovereign drops blend lute, neon synth & lunar glass together.',
  },
  {
    id: 'sting-architect',
    group: 'stings',
    groupLabel: 'Stings & Motifs',
    zone: 'The Architect’s Silent Presence',
    palette: 'Polite glass pause chime · clinical metronome tick',
    stems: 'Loop 1 single chime → Loop 2 reversed tail → Loop 4+ tick',
    evolution: 'Expands into stark polyphonic glass inside The White Atrium.',
  },
];

export interface ReplayAudioStem {
  stem: string;
  role: string;
  expansionRule: string;
}

export const ADAPTIVE_AUDIO_STEMS: ReplayAudioStem[] = [
  {
    stem: 'Stem 1 · Ambience Bed',
    role: 'Waterfalls, hearth fire, cavern wind, rain, coolant spray',
    expansionRule: 'Swaps automatically by zone & Loop 2+ WeatherManager state.',
  },
  {
    stem: 'Stem 2 · Harmonic Core',
    role: 'Key-locked ambient pads & chords matching current Era',
    expansionRule: 'Shared key lets hubs, streets & dungeons crossfade seamlessly.',
  },
  {
    stem: 'Stem 3 · Rotating Melody',
    role: 'Alternate A / B / C phrases + Accent-Pack lead instruments',
    expansionRule: 'Tag new .ogg stems by biome/loop_min to add fresh tracks anytime.',
  },
  {
    stem: 'Stem 4 · Intensity & Drift',
    role: 'Combat drums, monsoon thunder, static crackle, Architect tick',
    expansionRule: 'Fades dynamically by aggro, boss phase, and Loop count.',
  },
];
