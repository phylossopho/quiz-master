import type { Settings } from '../../types/settings';

export const DEFAULT_SETTINGS: Settings = {
  buttonDensity: 'normal',
  showNumbers: true,
  answerLayout: 'list',
  questionSize: 20,
  answerSize: 16,
  hudTextSize: 18,
  statusTextSize: 14,
  generalTextSize: 16,
  backgroundOpacity: 1,
  font: 'system',
  animations: true,
  soundEnabled: true,
  soundVolume: 70,
  correctSound: 'synth',
  autoAdvance: false,
  autoAdvanceMs: 600,
  showNavigationButtons: false
};