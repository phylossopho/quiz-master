import { useGameStore } from '../../store/gameStore';
import { bank } from '../../data/bank';
import { shuffle } from '../../lib/shuffle';
import { optionsFor } from '../../lib/format';
import { MAX_HP } from '../../lib/combat';
import { randomAvatar } from '../../lib/avatars';
import type { Level } from '../../types/question';
import type { ClassId, Player } from '../../types/player';

export function useStartSingle(onError: (message: string | null) => void) {
  const s = useGameStore();

  return (level: Level | null, avatar: ClassId, count = 18) => {
    const active = s.tests.find((test) => test.id === s.activeTestId);
    const source = active?.questions ?? bank;
    const pool = source.filter((q) => (level ? q.level === level : true));
    const questions = shuffle(pool).slice(0, Math.min(count, pool.length));
    if (questions.length === 0) {
      onError('No hay preguntas para ese nivel.');
      return;
    }
    onError(null);
    s.setQuestions(questions);
    s.setOptions(optionsFor(questions[0]));
    const enemyAvatar = randomAvatar();
    const backgroundIndex = 1 + Math.floor(Math.random() * 12);
    const you: Player = { id: 'you', name: 'Tú', avatar, connected: true, hp: MAX_HP };
    s.setPlayers([you]);
    s.setBattle({ enemyAvatar, backgroundIndex });
    s.setMode('practice');
    s.setLevel(level);
    s.setAvatar(avatar);
    s.resetStreak();
    s.setScreen('game');
  };
}