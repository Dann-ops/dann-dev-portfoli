export type RetroSfxKind = 'start' | 'select' | 'back' | 'toggle';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffsetSec: number,
  durationSec: number,
  type: OscillatorType = 'square',
  peakGain = 0.045,
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const startTime = ctx.currentTime + startOffsetSec;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + durationSec + 0.01);
}

/**
 * Reproduce un efecto retro breve y sutil usando Web Audio API (sin archivos externos).
 */
export function playRetroSfx(kind: RetroSfxKind): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    switch (kind) {
      case 'start':
        playTone(ctx, 523.25, 0, 0.07, 'square', 0.04);
        playTone(ctx, 659.25, 0.065, 0.07, 'square', 0.04);
        playTone(ctx, 783.99, 0.13, 0.11, 'triangle', 0.05);
        break;
      case 'select':
        playTone(ctx, 587.33, 0, 0.055, 'square', 0.035);
        break;
      case 'back':
        playTone(ctx, 440, 0, 0.05, 'triangle', 0.045);
        playTone(ctx, 329.63, 0.045, 0.07, 'triangle', 0.04);
        break;
      case 'toggle':
        playTone(ctx, 698.46, 0, 0.045, 'sine', 0.04);
        break;
    }
  } catch {
    // Ignora bloqueos de audio del navegador
  }
}
