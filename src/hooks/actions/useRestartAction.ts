import type { GameStore } from '../../store/gameStore';
import type { ClassId } from '../../types/player';
import type { useGame } from '../useGame';

type Game = ReturnType<typeof useGame>;

interface Params {
  game: Game;
  state: GameStore;
  avatar: ClassId;
  isMulti: boolean;
}

export function useRestartAction({ game, state, avatar, isMulti }: Params) {
  return () => {
    if (isMulti) {
      game.leaveRoom();
      state.setRoom(null);
      state.setScreen('lobby');
      return;
    }
    state.setAvatar(avatar);
    game.startSingle(state.level, avatar, 18);
  };
}