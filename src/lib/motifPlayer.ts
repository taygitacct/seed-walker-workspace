export type MotifEra = 'act1' | 'act2' | 'act3' | 'harmony' | 'architect' | 'countess';

export interface MotifNote {
  freq: number;
  startSec: number;
  durationSec: number;
  gain: number;
}

export interface MotifPreset {
  id: MotifEra;
  label: string;
  subtitle: string;
}

export const MOTIF_PRESETS: MotifPreset[] = [
  {
    id: 'act1',
    label: 'Act I · Lute',
    subtitle: 'Toby Reed / Amber Flagon',
  },
  {
    id: 'act2',
    label: 'Act II · Lo-Fi',
    subtitle: 'Capt. Tobias / Neon Flagon',
  },
  {
    id: 'act3',
    label: 'Act III · Glass',
    subtitle: 'Nav-Bot T0-B1 / Zero-G',
  },
  {
    id: 'harmony',
    label: 'All 3 Harmonized',
    subtitle: 'Lunar relay payoff',
  },
  {
    id: 'architect',
    label: 'Architect Chime',
    subtitle: 'Loop 1 polite pause cue',
  },
  {
    id: 'countess',
    label: 'Countess · E4',
    subtitle: 'Loop 10+ return echo',
  },
];

// Toby's canon 4-note melody ("Doo—do—dee—dum"): warm D major / suspended cadence
const FOUR_NOTE_BASE: { freq: number; startSec: number; durationSec: number }[] = [
  { freq: 293.66, startSec: 0.0, durationSec: 0.55 }, // D4 (Doo—)
  { freq: 440.0, startSec: 0.58, durationSec: 0.34 }, // A4 (do—)
  { freq: 369.99, startSec: 0.94, durationSec: 0.34 }, // F#4 (dee—)
  { freq: 329.63, startSec: 1.32, durationSec: 0.85 }, // E4 (dum.)
];

export function buildMotifSchedule(era: MotifEra): MotifNote[] {
  if (era === 'architect') {
    return [
      { freq: 587.33, startSec: 0.0, durationSec: 0.5, gain: 0.14 }, // D5 sterile glass
      { freq: 880.0, startSec: 0.06, durationSec: 0.7, gain: 0.08 }, // A5 crisp overtone
    ];
  }

  if (era === 'countess') {
    return [
      { freq: 164.81, startSec: 0.0, durationSec: 2.1, gain: 0.14 }, // E3 obsidian organ base
      { freq: 329.63, startSec: 0.08, durationSec: 1.9, gain: 0.09 }, // E4 answering echo
      { freq: 493.88, startSec: 0.16, durationSec: 1.6, gain: 0.05 }, // B4 hollow fifth
      { freq: 311.13, startSec: 0.55, durationSec: 1.35, gain: 0.04 }, // D#4 subtle crimson tension
    ];
  }

  if (era === 'act2') {
    return FOUR_NOTE_BASE.map((n) => ({ ...n, gain: 0.15 }));
  }

  if (era === 'act3') {
    return FOUR_NOTE_BASE.map((n) => ({ ...n, freq: n.freq * 2, durationSec: n.durationSec * 1.25, gain: 0.11 }));
  }

  if (era === 'harmony') {
    return [
      ...FOUR_NOTE_BASE.map((n) => ({ ...n, freq: n.freq * 0.5, durationSec: n.durationSec * 1.15, gain: 0.09 })),
      ...FOUR_NOTE_BASE.map((n) => ({ ...n, gain: 0.1 })),
      ...FOUR_NOTE_BASE.map((n) => ({ ...n, freq: n.freq * 2, durationSec: n.durationSec * 1.3, gain: 0.06 })),
    ];
  }

  return FOUR_NOTE_BASE.map((n) => ({ ...n, gain: 0.16 }));
}

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedCtx) sharedCtx = new Ctx();
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

export function playMotifPreview(era: MotifEra): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;

  const now = ctx.currentTime + 0.03;
  const schedule = buildMotifSchedule(era);

  for (const note of schedule) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    if (era === 'act1') {
      osc.type = 'triangle';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now + note.startSec);
    } else if (era === 'act2') {
      osc.type = 'sine';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(950, now + note.startSec);
    } else if (era === 'act3' || era === 'architect') {
      osc.type = 'sine';
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(220, now + note.startSec);
    } else if (era === 'countess') {
      osc.type = 'sawtooth';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, now + note.startSec);
    } else {
      osc.type = 'triangle';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now + note.startSec);
    }

    osc.frequency.setValueAtTime(note.freq, now + note.startSec);

    env.gain.setValueAtTime(0.0001, now + note.startSec);
    env.gain.linearRampToValueAtTime(note.gain, now + note.startSec + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + note.startSec + note.durationSec);

    osc.connect(filter);
    filter.connect(env);
    env.connect(ctx.destination);

    osc.start(now + note.startSec);
    osc.stop(now + note.startSec + note.durationSec + 0.04);
  }

  return true;
}
