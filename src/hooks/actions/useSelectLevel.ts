import type { GameStore } from '../../store/gameStore';
import type { Level } from '../../types/question';

export function useSelectLevel(state: GameStore) {
  return (nextLevel: Level | null) => {
    state.setLevel(nextLevel);
    state.setScreen('character');
  };
}