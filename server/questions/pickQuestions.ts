import type { Question } from '../../src/types/question';
import { shuffle } from '../../src/lib/shuffle';

export function pickQuestions(
  pool: Question[],
  count: number,
  rng: () => number = Math.random
): Question[] {
  return shuffle(pool, rng).slice(0, Math.min(count, pool.length));
}