export type Level = 'facil' | 'medio' | 'dificil';

export type QuestionField = 'prompt' | 'correct' | 'distractors' | 'level';

export interface QuestionIssue {
  field: QuestionField;
  message: string;
  severity: 'error' | 'warning';
}

export interface DraftQuestion {
  id: string;
  prompt: string;
  correct: string;
  distractors: string[];
  explanation: string;
  level: Level | null;
  issues: QuestionIssue[];
}

export interface TestWarning {
  message: string;
  severity: 'error' | 'warning';
}

export interface Question {
  id: string;
  prompt: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
  level: Level;
}

export interface TestSet {
  id: string;
  title: string;
  subject: string;
  createdAt: string;
  updatedAt: string;
  questions: Question[];
  drafts?: DraftQuestion[];
  warnings?: TestWarning[];
}