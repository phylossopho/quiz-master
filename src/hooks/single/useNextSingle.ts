import { useGameStore } from '../../store/gameStore';
import { optionsFor } from '../../lib/format';

export function useNextSingle() {
  const s = useGameStore();

  return () => {
    if (s.index + 1 >= s.questions.length) {
      s.setScreen('results');
      return;
    }
    const nextQuestion = s.questions[s.index + 1];
    s.next();
    s.setOptions(optionsFor(nextQuestion));
  };
}