import type { StateCreator } from 'zustand';
import type { Settings } from '../../types/settings';
import { DEFAULT_SETTINGS, loadSettings, saveSettings } from '../../lib/settings';
import type { GameStore } from '../gameStore';

export interface SettingsSlice {
  settings: Settings;
  setSettings: (patch: Partial<Settings>) => void;
  resetSettings: () => void;
}

function cloneDefaultSettings(): Settings {
  return structuredClone
    ? structuredClone(DEFAULT_SETTINGS)
    : (JSON.parse(JSON.stringify(DEFAULT_SETTINGS)) as Settings);
}

const initial: Settings = {
  ...cloneDefaultSettings(),
  ...loadSettings()
};

export const createSettingsSlice: StateCreator<GameStore, [], [], SettingsSlice> = (set, get) => ({
  settings: initial,
  setSettings: (patch) => {
    const settings = { ...get().settings, ...patch };
    saveSettings(settings);
    set({ settings });
  },
  resetSettings: () => {
    const fresh = cloneDefaultSettings();
    saveSettings(fresh);
    set({ settings: fresh });
  }
});