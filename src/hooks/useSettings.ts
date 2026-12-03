import { useGameStore } from '../store/gameStore';

export function useSettings() {
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);
  const resetSettings = useGameStore((s) => s.resetSettings);
  return { settings, setSettings, resetSettings };
}