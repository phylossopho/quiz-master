import type { useGame } from '../useGame';

type Game = ReturnType<typeof useGame>;

interface Params {
  game: Game;
  isMulti: boolean;
}

export function useAnswerAction({ game, isMulti }: Params) {
  return (option: string) => {
    if (isMulti) game.answerMulti(option);
    else game.answer(option);
  };
}