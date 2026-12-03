import type { BattleLayout } from '../../types/layout';
import { DEFAULT_ELEMENTS, STORAGE_KEY } from './constants';
import { isBattleLayout } from './validation';

export function loadElements(): BattleLayout {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ELEMENTS;
    const parsed = JSON.parse(raw) as unknown;
    if (!isBattleLayout(parsed)) return DEFAULT_ELEMENTS;
    return parsed;
  } catch {
    return DEFAULT_ELEMENTS;
  }
}

export function saveElements(elements: BattleLayout): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(elements));
  } catch {
    // almacenamiento no disponible: se ignora
  }
}

export async function exportLayoutFile(
  elements: BattleLayout,
  suggestedName = 'battle-layout.json'
): Promise<boolean> {
  const payload = JSON.stringify(elements, null, 2);
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });

  if (typeof window !== 'undefined' && 'showSaveFilePicker' in window) {
    try {
      const picker = (window as unknown as {
        showSaveFilePicker: (options?: {
          suggestedName?: string;
          types?: Array<{
            description?: string;
            accept: Record<string, string[]>;
          }>;
        }) => Promise<{
          createWritable: () => Promise<{
            write: (data: Blob | string) => Promise<void>;
            close: () => Promise<void>;
          }>;
        }>;
      }).showSaveFilePicker;

      const handle = await picker({
        suggestedName,
        types: [
          {
            description: 'Archivo JSON de layout',
            accept: { 'application/json': ['.json'] }
          }
        ]
      });

      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return true;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return false;
      }
    }
  }

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = suggestedName;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  return true;
}