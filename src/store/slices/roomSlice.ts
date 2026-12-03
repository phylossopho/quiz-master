import type { StateCreator } from 'zustand';
import type { Room } from '../../types/room';
import type { GameStore } from '../gameStore';

export interface RoomSlice {
  room: Room | null;
  setRoom: (room: Room | null) => void;
}

export const createRoomSlice: StateCreator<GameStore, [], [], RoomSlice> = (set) => ({
  room: null,
  setRoom: (room) => set({ room })
});