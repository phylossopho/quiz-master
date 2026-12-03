import type { GameStore } from '../../store/gameStore';
import type { ClassId } from '../../types/player';
import type { Level } from '../../types/question';
import type { useGame } from '../useGame';

type Game = ReturnType<typeof useGame>;

interface Params {
  game: Game;
  state: GameStore;
  level: Level | null;
}

export function useStartGame({ game, state, level }: Params) {
  return (chosen: ClassId) => {
    state.setAvatar(chosen);
    game.startSingle(level, chosen, 18);
  };
}