import type { Level } from './question';

export type GameMode = 'practice' | 'multi';
export type Screen =
  | 'welcome'
  | 'menu'
  | 'mode'
  | 'library'
  | 'test-select'
  | 'level'
  | 'character'
  | 'lobby'
  | 'game'
  | 'results';

export type { Level };