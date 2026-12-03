/// <reference lib="dom" />
import type { SoundName } from './types';
import { loadSoundFile } from './files';
import { playSynth } from './synth';

export type { SoundName } from './types';

export async function playSound(
  name: SoundName,
  enabled: boolean,
  volumePercent: number,
  selected?: string
): Promise<void> {
  if (!enabled || volumePercent <= 0) return;
  const volume = Math.max(0, Math.min(1, volumePercent / 100));
  const file = await loadSoundFile(name, selected);
  if (file) {
    file.volume = volume;
    try {
      await file.play();
      return;
    } catch {
      // fallback a síntesis
    }
  }
  playSynth(name, volume);
}