import type { Level } from '../../types/question';

export interface Draft {
  prompt?: string;
  correct?: string;
  distractors: string[];
  explanation?: string;
  level: Level;
}