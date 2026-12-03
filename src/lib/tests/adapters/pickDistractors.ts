import { shuffle } from '../../shuffle';

export function pickDistractors(
  correct: string,
  candidates: unknown[],
  count = 3
): [string, string, string] | null {
  const seen = new Set([correct.trim()]);
  const pool: string[] = [];

  for (const candidate of candidates) {
    if (typeof candidate !== 'string') continue;
    const value = candidate.trim();
    if (!value || seen.has(value)) continue;
    seen.add(value);
    pool.push(value);
  }

  if (pool.length < count) return null;
  return shuffle(pool).slice(0, count) as [string, string, string];
}