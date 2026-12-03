import type { Question } from '../types/question';
import { shuffle } from './shuffle';

export function optionsFor(q: Question, rng: () => number = Math.random): string[] {
  return shuffle([q.correct, ...q.distractors], rng);
}