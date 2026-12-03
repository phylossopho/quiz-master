import { useGameStore } from '../../store/gameStore';
import { MAX_HP, damageFor } from '../../lib/combat';

export function useAnswerSingle() {
  return (option: string) => {
    const st = useGameStore.getState();
    const q = st.questions[st.index];
    if (!q || st.revealed) return;
    const correct = option === q.correct;
    st.select(option);
    st.reveal();
    st.registerResult(correct);

    const enemy = st.enemyAvatar;
    if (enemy) {
      if (correct) st.damageEnemy(damageFor(st.avatar, enemy));
      else st.damagePlayer('you', damageFor(enemy, st.avatar));
    }

    const after = useGameStore.getState();
    const youHp = after.players.find((p) => p.id === 'you')?.hp ?? MAX_HP;
    if (after.enemyHp <= 0 || youHp <= 0) {
      after.setScreen('results');
    }
  };
}