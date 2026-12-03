import type { Question } from '../../types/question';
import { toQuestion } from '../tests/drafts';
import { parseQuestionDrafts } from './parseQuestionDrafts';

export function parseQuestionFile(text: string): Question[] {
  return parseQuestionDrafts(text)
    .map((draft, index) => toQuestion(draft, 'bank', index))
    .filter((question): question is Question => question !== null);
}