import { useGameStore } from '../store/gameStore';
import { MAX_HP } from '../lib/combat';
import type { ClassId } from '../types/player';
import type { SpriteState } from '../lib/assets';

export function useBattleView() {
  const state = useGameStore();
  const {
    mode, room, playerId, players, questions, index, selected, revealed,
    enemyAvatar: battleEnemy, enemyHp: battleEnemyHp, backgroundIndex: battleBg
  } = state;

  const question = questions[index];
  const isMulti = mode === 'multi';
  const myId = playerId ?? 'you';
  const me = players.find((p) => p.id === myId);
  const opponent = players.find((p) => p.id !== myId);

  const enemyAvatar: ClassId = isMulti
    ? opponent?.avatar ?? 'guerrero'
    : battleEnemy ?? 'guerrero';
  const backgroundIndex = isMulti ? room?.backgroundIndex ?? 1 : battleBg;
  const playerHp = me?.hp ?? MAX_HP;
  const enemyHp = isMulti ? opponent?.hp ?? MAX_HP : battleEnemyHp;

  const isAttacker = isMulti ? room?.turn === myId : true;
  const correct = revealed && selected === question?.correct;
  const playerState: SpriteState = !revealed ? 'espera' : correct ? 'ataque' : 'herido';
  const enemyState: SpriteState = !revealed ? 'espera' : correct ? 'herido' : 'ataque';

  return {
    state, question, isMulti, myId, me, opponent,
    enemyAvatar, backgroundIndex, playerHp, enemyHp,
    correct, playerState, enemyState, isAttacker
  };
}