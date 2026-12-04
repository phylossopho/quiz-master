import type { StateCreator } from 'zustand';
import type { Room } from '../../types/room';
import type { GameStore } from '../gameStore';

export interface RoomSlice {
  room: Room | null;
  combatEffect: { correct: boolean; defenderId: string; nonce: number } | null;
  setRoom: (room: Room | null) => void;
  setCombatEffect: (effect: RoomSlice['combatEffect']) => void;
}

export const createRoomSlice: StateCreator<GameStore, [], [], RoomSlice> = (set) => ({
  room: null,
  combatEffect: null,
  setRoom: (room) => set({ room }),
  setCombatEffect: (combatEffect) => set({ combatEffect })
});
