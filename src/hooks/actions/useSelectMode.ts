import type { GameStore } from '../../store/gameStore';
import type { GameMode } from '../../types/game';

export function useSelectMode(state: GameStore) {
  return (nextMode: GameMode) => {
    state.setMode(nextMode);
    if (nextMode === 'multi') {
      state.setScreen('lobby');
      return;
    }
    state.setScreen('test-select');
  };
}