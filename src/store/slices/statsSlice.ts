import type { StateCreator } from 'zustand';
import type { GameStore } from '../gameStore';

export interface StatsSlice {
  streak: number;
  bestStreak: number;
  registerResult: (correct: boolean) => void;
  resetStreak: () => void;
}

export const createStatsSlice: StateCreator<GameStore, [], [], StatsSlice> = (set) => ({
  streak: 0,
  bestStreak: 0,
  registerResult: (correct) =>
    set((s) => {
      if (!correct) return { streak: 0 };
      const streak = s.streak + 1;
      return { streak, bestStreak: Math.max(s.bestStreak, streak) };
    }),
  resetStreak: () => set({ streak: 0, bestStreak: 0 })
});