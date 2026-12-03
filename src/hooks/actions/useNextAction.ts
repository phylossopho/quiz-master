import type { useGame } from '../useGame';

type Game = ReturnType<typeof useGame>;

interface Params {
  game: Game;
  isMulti: boolean;
}

export function useNextAction({ game, isMulti }: Params) {
  return () => {
    if (isMulti) game.nextMulti();
    else game.next();
  };
}