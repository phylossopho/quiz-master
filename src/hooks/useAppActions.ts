import type { GameStore } from '../store/gameStore';
import type { ClassId } from '../types/player';
import type { Level } from '../types/question';
import type { useGame } from './useGame';
import { useSelectMode } from './actions/useSelectMode';
import { useSelectLevel } from './actions/useSelectLevel';
import { useStartGame } from './actions/useStartGame';
import { useAnswerAction } from './actions/useAnswerAction';
import { useNextAction } from './actions/useNextAction';
import { useRestartAction } from './actions/useRestartAction';

type Game = ReturnType<typeof useGame>;

interface Params {
  game: Game;
  state: GameStore;
  level: Level | null;
  avatar: ClassId;
  isMulti: boolean;
}

export function useAppActions({ game, state, level, avatar, isMulti }: Params) {
  const handleSelectMode = useSelectMode(state);
  const handleSelectLevel = useSelectLevel(state);
  const handleStart = useStartGame({ game, state, level });
  const handleAnswer = useAnswerAction({ game, isMulti });
  const handleNext = useNextAction({ game, isMulti });
  const handleRestart = useRestartAction({ game, state, avatar, isMulti });

  return {
    handleSelectMode,
    handleSelectLevel,
    handleStart,
    handleAnswer,
    handleNext,
    handleRestart
  };
}