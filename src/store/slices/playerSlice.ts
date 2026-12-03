import type { StateCreator } from 'zustand';
import type { Player } from '../../types/player';
import type { GameStore } from '../gameStore';
import { applyDamage } from '../../lib/combat';

export interface PlayerSlice {
  players: Player[];
  setPlayers: (players: Player[]) => void;
  damagePlayer: (id: string, amount: number) => void;
}

export const createPlayerSlice: StateCreator<GameStore, [], [], PlayerSlice> = (set) => ({
  players: [],
  setPlayers: (players) => set({ players }),
  damagePlayer: (id, amount) =>
    set((s) => ({
      players: s.players.map((p) =>
        p.id === id ? { ...p, hp: applyDamage(p.hp, amount) } : p
      )
    }))
});