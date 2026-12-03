import type {
  DraftQuestion,
  Level,
  Question,
  QuestionIssue,
  TestSet,
  TestWarning
} from '../../types/question';
import { pickDistractors } from './adapters/pickDistractors';

function clean(value: string): string {
  return value.trim();
}

export function draftFromQuestion(question: Question): DraftQuestion {
  return {
    id: question.id,
    prompt: question.prompt,
    correct: question.correct,
    distractors: [...question.distractors],
    explanation: question.explanation,
    level: question.level,
    issues: []
  };
}

export function validateDraft(draft: DraftQuestion): QuestionIssue[] {
  const issues: QuestionIssue[] = [];
  const prompt = clean(draft.prompt);
  const correct = clean(draft.correct);
  const distractors = draft.distractors.map(clean);
  const filled = distractors.filter(Boolean);

  if (!prompt) {
    issues.push({ field: 'prompt', message: 'Falta el enunciado.', severity: 'error' });
  }
  if (!correct) {
    issues.push({ field: 'correct', message: 'Falta la respuesta correcta.', severity: 'error' });
  }
  if (!draft.level) {
    issues.push({ field: 'level', message: 'Falta el nivel.', severity: 'error' });
  }
  if (filled.length < 3) {
    issues.push({
      field: 'distractors',
      message: `Se esperan 3 distractores; hay ${filled.length}.`,
      severity: 'error'
    });
  }
  if (distractors.some((value) => !value)) {
    issues.push({
      field: 'distractors',
      message: 'Hay distractores vacíos.',
      severity: 'error'
    });
  }
  if (correct && distractors.includes(correct)) {
    issues.push({
      field: 'distractors',
      message: 'Un distractor coincide con la respuesta correcta.',
      severity: 'error'
    });
  }
  if (new Set(filled).size !== filled.length) {
    issues.push({
      field: 'distractors',
      message: 'Hay distractores duplicados.',
      severity: 'error'
    });
  }

  return issues;
}

export function isDraftValid(draft: DraftQuestion): boolean {
  return validateDraft(draft).length === 0;
}

export function toQuestion(draft: DraftQuestion, testId: string, index: number): Question | null {
  if (!isDraftValid(draft)) return null;
  const correct = clean(draft.correct);
  const distractors = pickDistractors(correct, draft.distractors);
  if (!distractors) return null;

  return {
    id: `${testId}-${draft.id || index + 1}`,
    prompt: clean(draft.prompt),
    correct,
    distractors,
    explanation: draft.explanation ?? '',
    level: (draft.level ?? 'facil') as Level
  };
}

export function normalizeTestSet(test: TestSet): TestSet {
  const drafts = (test.drafts ?? test.questions.map(draftFromQuestion)).map((draft) => ({
    ...draft,
    issues: validateDraft(draft)
  }));
  const questions = drafts
    .map((draft, index) => toQuestion(draft, test.id, index))
    .filter((question): question is Question => question !== null);
  const warnings: TestWarning[] = test.warnings ?? [];

  return {
    ...test,
    drafts,
    questions,
    warnings
  };
}

export function countDraftIssues(drafts: DraftQuestion[]): { valid: number; invalid: number } {
  let valid = 0;
  for (const draft of drafts) {
    if (isDraftValid(draft)) valid += 1;
  }
  return { valid, invalid: drafts.length - valid };
}