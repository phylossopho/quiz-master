import type { StateCreator } from 'zustand';
import type { ClassId } from '../../types/player';
import type { GameStore } from '../gameStore';
import { MAX_HP, applyDamage } from '../../lib/combat';

export interface BattleSlice {
  enemyAvatar: ClassId | null;
  enemyHp: number;
  backgroundIndex: number;
  setBattle: (config: { enemyAvatar: ClassId; backgroundIndex: number }) => void;
  damageEnemy: (amount: number) => void;
}

export const createBattleSlice: StateCreator<GameStore, [], [], BattleSlice> = (set) => ({
  enemyAvatar: null,
  enemyHp: MAX_HP,
  backgroundIndex: 1,
  setBattle: ({ enemyAvatar, backgroundIndex }) =>
    set({ enemyAvatar, enemyHp: MAX_HP, backgroundIndex }),
  damageEnemy: (amount) => set((s) => ({ enemyHp: applyDamage(s.enemyHp, amount) }))
});