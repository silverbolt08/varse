import { createSynth, type Synth } from './synth';

/**
 * The one synth for the page, or null while sound is off. The AudioContext is
 * only created inside a user gesture, as browsers require.
 */
let synth: Synth | null = null;
let ctx: AudioContext | null = null;
let on = false;

export function setSoundOn(value: boolean): void {
  on = value;
  if (!on) {
    void ctx?.suspend();
    return;
  }
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    ctx = new Ctor();
    synth = createSynth(ctx);
  }
  if (ctx.state !== 'running') {
    void ctx.resume().catch(() => {});
  }
}

export function rustle(intensity: number): void {
  if (on && ctx?.state === 'running') synth?.rustle(intensity);
}

export function thump(): void {
  if (on && ctx?.state === 'running') synth?.thump();
}
