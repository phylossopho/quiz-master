import type { Settings } from '../../types/settings';

const densities = ['compact', 'normal'];
const fonts = ['system', 'mono'];
const answerLayouts = ['list', 'grid', 'flex'];

function isSize(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 10 && value <= 54;
}

function isVolume(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;
}

function isOpacity(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;
}

export function isSettings(value: unknown): value is Settings {
  if (!value || typeof value !== 'object') return false;
  const s = value as Record<string, unknown>;
  return (
    densities.includes(s.buttonDensity as string) &&
    typeof s.showNumbers === 'boolean' &&
    answerLayouts.includes(s.answerLayout as string) &&
    isSize(s.questionSize) &&
    isSize(s.answerSize) &&
    isSize(s.hudTextSize) &&
    isSize(s.statusTextSize) &&
    isSize(s.generalTextSize) &&
    isOpacity(s.backgroundOpacity) &&
    fonts.includes(s.font as string) &&
    typeof s.animations === 'boolean' &&
    typeof s.soundEnabled === 'boolean' &&
    isVolume(s.soundVolume) &&
    typeof s.correctSound === 'string' &&
    typeof s.autoAdvance === 'boolean' &&
    typeof s.showNavigationButtons === 'boolean' &&
    typeof s.autoAdvanceMs === 'number' &&
    Number.isFinite(s.autoAdvanceMs) &&
    s.autoAdvanceMs >= 100 &&
    s.autoAdvanceMs <= 1200
  );
}
