/// <reference lib="dom" />
import type { SoundName } from './types';

const modules = import.meta.glob('/sonidos/*.{mp3,wav,ogg}', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>;

const urls = Object.values(modules);
const byFilename = new Map<string, string>();
const audioCache = new Map<string, HTMLAudioElement>();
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

function soundUrl(name: SoundName, selected?: string): string | undefined {
  let src: string | undefined;
  if (name === 'correct') {
    src =
      selected && selected !== 'synth'
        ? selected
        : byFilename.get('correcto.mp3') ?? byFilename.get('correct.mp3');
  } else {
    src = byFilename.get('victoria.mp3') ?? byFilename.get('victory.mp3');
  }

  return src && urls.includes(src) ? src : undefined;
}

function getAudio(src: string): HTMLAudioElement {
  let audio = audioCache.get(src);
  if (!audio) {
    audio = new Audio(src);
    audio.preload = 'auto';
    audio.playsInline = true;
    audioCache.set(src, audio);
  }
  return audio;
}

export function preloadSoundFile(name: SoundName, selected?: string): void {
  if (typeof window === 'undefined') return;
  const src = soundUrl(name, selected);
  if (src) getAudio(src).load();
}

export async function loadSoundFile(name: SoundName, selected?: string): Promise<HTMLAudioElement | null> {
  if (typeof window === 'undefined') return null;
  const src = soundUrl(name, selected);
  return src ? getAudio(src) : null;
}
