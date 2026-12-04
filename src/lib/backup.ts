import type { BattleLayout } from '../types/layout';
import type { Settings } from '../types/settings';
import type { TestSet } from '../types/question';
import { isBattleLayout } from './layout/validation';
import { isSettings } from './settings/validation';
import { isTestSet } from './tests/validation';
import { VALID_THEMES, type Theme } from '../store/theme/constants';

export interface AppBackup {
  app: 'batalla-rpg';
  version: 1;
  exportedAt: string;
  layout: BattleLayout;
  settings: Settings;
  theme: Theme;
  tests: TestSet[];
}

export type ImportedData =
  | { kind: 'backup'; data: AppBackup }
  | { kind: 'layout'; layout: BattleLayout };

export function createBackup(data: Omit<AppBackup, 'app' | 'version' | 'exportedAt'>): AppBackup {
  return { app: 'batalla-rpg', version: 1, exportedAt: new Date().toISOString(), ...data };
}

export function parseImportedData(text: string): ImportedData {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('El archivo no contiene JSON válido.');
  }
  if (!parsed || typeof parsed !== 'object') throw new Error('Formato de archivo no reconocido.');
  const value = parsed as Record<string, unknown>;

  // Keep support for layout files exported by earlier versions.
  if (value.version === 2 && isBattleLayout(value.elements)) {
    return { kind: 'layout', layout: value.elements };
  }

  if (
    value.app === 'batalla-rpg' && value.version === 1 &&
    isBattleLayout(value.layout) && isSettings(value.settings) &&
    VALID_THEMES.includes(value.theme as Theme) && Array.isArray(value.tests) &&
    value.tests.every(isTestSet)
  ) {
    return { kind: 'backup', data: value as unknown as AppBackup };
  }
  throw new Error('El respaldo está incompleto o contiene datos inválidos.');
}

export function downloadBackup(data: AppBackup): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'batalla-rpg-respaldo.json';
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
