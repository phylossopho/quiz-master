export type TransitionType =
  | 'slide'
  | 'modal'
  | 'fullscreen'
  | 'crossfade'
  | 'none';

export type NavDirection = 'forward' | 'back' | 'replace';

export interface NavIntent {
  screen: string;
  direction: NavDirection;
  transition: TransitionType;
}

export type ScreenTransitionConfig = {
  type: TransitionType;
  duration: number;
};

export const TRANSITION_DURATIONS: Record<TransitionType, number> = {
  slide: 320,
  modal: 240,
  fullscreen: 400,
  crossfade: 280,
  none: 0,
};