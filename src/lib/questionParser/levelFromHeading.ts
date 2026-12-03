import type { Level } from '../../types/question';

export function levelFromHeading(line: string): Level | null {
  const t = line.toLowerCase();
  if (t.includes('fácil') || t.includes('facil')) return 'facil';
  if (t.includes('intermedia') || t.includes('intermedio') || t.includes('medio')) return 'medio';
  if (t.includes('difícil') || t.includes('dificil')) return 'dificil';
  return null;
}