export type Synth = { rustle(intensity: number): void; thump(): void };

const RUSTLE_EVERY_MS = 120;

/** Paper sounds made from noise and one sine, so no audio files ship. */
export function createSynth(ctx: AudioContext): Synth {
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  const out = ctx.createGain();
  out.gain.value = 0.9;
  out.connect(ctx.destination);

  let lastRustle = 0;

  function burst(at: number, length: number, type: BiquadFilterType, freq: number, q: number, peak: number) {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(peak, at + length * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    src.connect(filter).connect(gain).connect(out);
    src.start(at, Math.random() * 0.8, length + 0.05);
  }

  return {
    rustle(intensity) {
      const now = performance.now();
      if (now - lastRustle < RUSTLE_EVERY_MS || intensity <= 0.05) return;
      lastRustle = now;
      const level = Math.min(1, intensity);
      burst(ctx.currentTime, 0.16 + level * 0.1, 'bandpass', 2400 + Math.random() * 1800, 0.8, 0.05 * level);
    },
    thump() {
      const at = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(70, at);
      osc.frequency.exponentialRampToValueAtTime(44, at + 0.2);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.55, at);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.26);
      osc.connect(gain).connect(out);
      osc.start(at);
      osc.stop(at + 0.3);
      burst(at, 0.03, 'highpass', 1800, 0.7, 0.22);
    },
  };
}
