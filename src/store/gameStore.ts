import { create } from 'zustand';
import { createRoomSlice, type RoomSlice } from './slices/roomSlice';
import { createPlayerSlice, type PlayerSlice } from './slices/playerSlice';
import { createQuestionSlice, type QuestionSlice } from './slices/questionSlice';
import { createUiSlice, type UiSlice } from './slices/uiSlice';
import { createBattleSlice, type BattleSlice } from './slices/battleSlice';
import { createLayoutSlice, type LayoutSlice } from './slices/layoutSlice';
import { createSettingsSlice, type SettingsSlice } from './slices/settingsSlice';
import { createStatsSlice, type StatsSlice } from './slices/statsSlice';
import { createTestSlice, type TestSlice } from './slices/testSlice';

export type GameStore = RoomSlice & PlayerSlice & QuestionSlice & UiSlice & BattleSlice & LayoutSlice & SettingsSlice & StatsSlice & TestSlice;

export const useGameStore = create<GameStore>((...args) => ({
  ...createRoomSlice(...args),
  ...createPlayerSlice(...args),
  ...createQuestionSlice(...args),
  ...createUiSlice(...args),
  ...createBattleSlice(...args),
  ...createLayoutSlice(...args),
  ...createSettingsSlice(...args),
  ...createStatsSlice(...args),
  ...createTestSlice(...args)
}));