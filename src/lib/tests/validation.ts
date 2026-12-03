import type { DraftQuestion, Question, TestSet } from '../../types/question';

export function isQuestion(value: unknown): value is Question {
  if (!value || typeof value !== 'object') return false;
  const q = value as Record<string, unknown>;
  return (
    typeof q.id === 'string' &&
    typeof q.prompt === 'string' &&
    typeof q.correct === 'string' &&
    Array.isArray(q.distractors) &&
    q.distractors.length === 3 &&
    q.distractors.every((item) => typeof item === 'string') &&
    typeof q.explanation === 'string' &&
    (q.level === 'facil' || q.level === 'medio' || q.level === 'dificil')
  );
}

export function isDraftQuestion(value: unknown): value is DraftQuestion {
  if (!value || typeof value !== 'object') return false;
  const q = value as Record<string, unknown>;
  return (
    typeof q.id === 'string' &&
    typeof q.prompt === 'string' &&
    typeof q.correct === 'string' &&
    Array.isArray(q.distractors) &&
    q.distractors.every((item) => typeof item === 'string') &&
    typeof q.explanation === 'string' &&
    (q.level === null || q.level === 'facil' || q.level === 'medio' || q.level === 'dificil') &&
    Array.isArray(q.issues)
  );
}

export function isTestSet(value: unknown): value is TestSet {
  if (!value || typeof value !== 'object') return false;
  const t = value as Record<string, unknown>;
  if (
    typeof t.id !== 'string' ||
    typeof t.title !== 'string' ||
    typeof t.subject !== 'string' ||
    typeof t.createdAt !== 'string' ||
    typeof t.updatedAt !== 'string' ||
    !Array.isArray(t.questions) ||
    !t.questions.every(isQuestion)
  ) {
    return false;
  }
  if (t.drafts !== undefined && (!Array.isArray(t.drafts) || !t.drafts.every(isDraftQuestion))) {
    return false;
  }
  if (t.warnings !== undefined && !Array.isArray(t.warnings)) return false;
  return true;
}