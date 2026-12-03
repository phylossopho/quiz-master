import type { DraftQuestion, Level } from '../../types/question';
import { validateDraft } from '../tests/drafts';
import { levelFromHeading } from './levelFromHeading';

export function parseQuestionDrafts(text: string): DraftQuestion[] {
  const clean = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const lines = clean.split('\n');
  const out: DraftQuestion[] = [];
  let level: Level = 'facil';
  let draft: DraftQuestion | null = null;

  const push = () => {
    if (!draft) return;
    draft.issues = validateDraft(draft);
    out.push(draft);
    draft = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    if (line.startsWith('[N3]')) {
      const next = levelFromHeading(line);
      if (next) level = next;
      continue;
    }
    if (line.startsWith('[P]')) {
      push();
      draft = {
        id: `q-${out.length + 1}`,
        prompt: line.slice(3).trim(),
        correct: '',
        distractors: [],
        explanation: '',
        level,
        issues: []
      };
      continue;
    }
    if (!draft) continue;
    if (line.startsWith('[OK]')) draft.correct = line.slice(4).trim();
    else if (line.startsWith('[R]')) draft.distractors.push(line.slice(3).trim());
    else if (line.startsWith('[EXPLICA]')) draft.explanation = line.slice(9).trim();
  }
  push();
  return out;
}