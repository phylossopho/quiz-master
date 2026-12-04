import type { Question } from '../../src/types/question';
import { shuffle } from '../../src/lib/shuffle';

export function pickQuestions(
  pool: Question[],
  count: number,
  rng: () => number = Math.random
): Question[] {
  if (pool.length === 0) return [];
  const out: Question[] = [];
  const shuffled = shuffle(pool, rng);
  for (let i = 0; i < count; i++) {
    out.push(shuffled[i % shuffled.length]);
  }
  return out;
}