import type { Settings } from '../../types/settings';
import { DEFAULT_SETTINGS } from './defaults';
import { isSettings } from './validation';

const KEY = 'batalla-rpg-settings';

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as unknown;
    return isSettings(parsed) ? parsed : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // almacenamiento no disponible: se ignora
  }
}