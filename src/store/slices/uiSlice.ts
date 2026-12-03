import type { StateCreator } from 'zustand';
import type { GameMode, Screen } from '../../types/game';
import type { Level } from '../../types/question';
import type { ClassId } from '../../types/player';
import type { GameStore } from '../gameStore';

export interface UiSlice {
  screen: Screen;
  mode: GameMode | null;
  level: Level | null;
  playerId: string | null;
  avatar: ClassId;
  setScreen: (screen: Screen) => void;
  setMode: (mode: GameMode | null) => void;
  setLevel: (level: Level | null) => void;
  setPlayerId: (id: string | null) => void;
  setAvatar: (avatar: ClassId) => void;
}

export const createUiSlice: StateCreator<GameStore, [], [], UiSlice> = (set) => ({
  screen: 'welcome',
  mode: null,
  level: null,
  playerId: null,
  avatar: 'guerrero',
  setScreen: (screen) => set({ screen }),
  setMode: (mode) => set({ mode }),
  setLevel: (level) => set({ level }),
  setPlayerId: (playerId) => set({ playerId }),
  setAvatar: (avatar) => set({ avatar })
});