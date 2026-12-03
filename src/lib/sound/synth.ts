/// <reference lib="dom" />
import type { SoundName } from './types';

let context: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!context) {
    const Ctor = window.AudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

function tone(
  ctx: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine'
) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + startOffset;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume), start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

export function playSynth(name: SoundName, volume: number): void {
  const ctx = getContext();
  if (!ctx) return;
  const v = Math.max(0, Math.min(1, volume));
  if (name === 'correct') {
    tone(ctx, 660, 0, 0.12, v * 0.18, 'triangle');
    tone(ctx, 880, 0.1, 0.16, v * 0.16, 'triangle');
    return;
  }
  tone(ctx, 523, 0, 0.16, v * 0.18, 'triangle');
  tone(ctx, 659, 0.14, 0.16, v * 0.18, 'triangle');
  tone(ctx, 784, 0.28, 0.22, v * 0.2, 'triangle');
  tone(ctx, 1047, 0.44, 0.3, v * 0.18, 'sine');
}