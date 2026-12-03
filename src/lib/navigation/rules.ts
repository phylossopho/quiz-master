import type { TransitionType } from './types';

// Map: screen -> transition type for FORWARD navigation
export const FORWARD_RULES: Record<string, TransitionType> = {
  welcome: 'none', // initial mount handled separately
  menu: 'slide',
  library: 'slide',
  'test-select': 'slide',
  level: 'slide',
  character: 'slide',
  lobby: 'slide',
  game: 'fullscreen',
  results: 'crossfade',
};

// Map: screen -> transition type for BACK navigation
// (uses same type, variants.ts handles direction)
export const BACK_RULES: Record<string, TransitionType> = {
  ...FORWARD_RULES,
};

// Screens that should NOT have swipe-back
export const NO_SWIPE_SCREENS = new Set([
  'welcome',
  'character',
  'lobby',
  'game',
]);

export function getTransitionType(
  screen: string,
  direction: 'forward' | 'back' | 'replace'
): TransitionType {
  if (direction === 'back') {
    return BACK_RULES[screen] ?? 'slide';
  }
  return FORWARD_RULES[screen] ?? 'slide';
}