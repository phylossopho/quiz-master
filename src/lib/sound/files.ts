/// <reference lib="dom" />
import type { SoundName } from './types';

const modules = import.meta.glob('/sonidos/*.{mp3,wav,ogg}', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>;

const urls = Object.values(modules);
const byFilename = new Map<string, string>();
for (const [path, url] of Object.entries(modules)) {
  const filename = path.split('/').pop()?.toLowerCase();
  if (filename) byFilename.set(filename, url);
}

export function getSoundFiles(): string[] {
  return urls;
}

export function getSoundLabel(src: string): string {
  const filename = src.split('/').pop() ?? src;
  try {
    return decodeURIComponent(filename);
  } catch {
    return filename;
  }
}

export async function loadSoundFile(
  name: SoundName,
  selected?: string
): Promise<HTMLAudioElement | null> {
  if (typeof window === 'undefined') return null;

  let src: string | undefined;
  if (name === 'correct') {
    src =
      selected && selected !== 'synth'
        ? selected
        : byFilename.get('correcto.mp3') ?? byFilename.get('correct.mp3');
  } else {
    src = byFilename.get('victoria.mp3') ?? byFilename.get('victory.mp3');
  }

  if (!src || !urls.includes(src)) return null;

  const audio = new Audio(src);
  audio.preload = 'auto';
  return audio;
}