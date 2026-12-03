import type { Level } from '../../../types/question';
import { levelFromHeading } from '../../questionParser/levelFromHeading';

export function normalizeLevel(value: unknown): Level | null {
  if (typeof value !== 'string') return null;
  const text = value.toLowerCase();
  if (text.includes('fácil') || text.includes('facil') || text === '1') return 'facil';
  if (
    text.includes('medio') ||
    text.includes('intermedia') ||
    text.includes('intermedio') ||
    text === '2'
  ) {
    return 'medio';
  }
  if (text.includes('difícil') || text.includes('dificil') || text === '3') return 'dificil';
  return null;
}

export function inferLevel(raw: Record<string, unknown>, heading?: string): Level {
  const direct =
    normalizeLevel(raw.level) ??
    normalizeLevel(raw.dificultad) ??
    normalizeLevel(raw.nivel) ??
    (heading ? levelFromHeading(heading) : null);
  if (direct) return direct;

  for (const key of ['bloque', 'tema', 'subtema', 'categoria']) {
    const value = raw[key];
    if (typeof value === 'string') {
      const level = levelFromHeading(value);
      if (level) return level;
    }
  }

  return 'facil';
}