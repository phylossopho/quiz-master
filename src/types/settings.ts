export type Density = 'compact' | 'normal';
export type Font = 'system' | 'mono';
export type AnswerLayout = 'list' | 'grid' | 'flex';

export interface Settings {
  buttonDensity: Density;
  showNumbers: boolean;
  answerLayout: AnswerLayout;
  questionSize: number;
  answerSize: number;
  hudTextSize: number;
  statusTextSize: number;
  generalTextSize: number;
  backgroundOpacity: number;
  font: Font;
  animations: boolean;
  soundEnabled: boolean;
  soundVolume: number;
  correctSound: string;
  autoAdvance: boolean;
  autoAdvanceMs: number;
  showNavigationButtons: boolean;
}