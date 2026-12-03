import type { SpriteState } from '../assets/types';

export function stateAnimation(state: SpriteState, side: 'left' | 'right') {
  if (state === 'ataque') {
    return { x: side === 'left' ? [0, 28, 0] : [0, -28, 0] };
  }
  if (state === 'herido') {
    return { x: [0, -6, 6, 0], opacity: [1, 0.55, 1] };
  }
  return { x: 0, opacity: 1 };
}