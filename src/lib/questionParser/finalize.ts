import type { Question } from '../../types/question';
import { pickDistractors } from '../tests/adapters/pickDistractors';
import type { Draft } from './types';

export function finalize(draft: Draft, index: number): Question {
  if (!draft.prompt) throw new Error(`Pregunta ${index}: falta [P]`);
  if (!draft.correct) throw new Error(`Pregunta ${index}: falta [OK]`);
  const distractors = pickDistractors(draft.correct, draft.distractors);
  if (!distractors) {
    throw new Error(
      `Pregunta ${index}: se esperaban al menos 3 distractores [R], hay ${draft.distractors.length}`
    );
  }
  return {
    id: `q-${index}`,
    prompt: draft.prompt,
    correct: draft.correct,
    distractors,
    explanation: draft.explanation ?? '',
    level: draft.level
  };
}