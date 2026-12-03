import type { BattleLayout, LayoutConfig } from '../../types/layout';
import { isBattleLayout } from './validation';

export function serializeLayout(elements: BattleLayout): string {
  const config: LayoutConfig = { version: 2, elements };
  return JSON.stringify(config, null, 2);
}

export function parseLayoutJson(text: string): BattleLayout {
  const parsed = JSON.parse(text) as LayoutConfig;
  if (parsed?.version !== 2 || !isBattleLayout(parsed.elements)) {
    throw new Error('Configuración de layout inválida');
  }
  return parsed.elements;
}

export function downloadLayout(
  elements: BattleLayout,
  suggestedName = 'batalla-rpg-layout.json'
): void {
  const payload = serializeLayout(elements);
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = suggestedName;
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);

  const clickHandler = () => {
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  anchor.addEventListener('click', clickHandler, { once: true });
  anchor.click();

  if (anchor.parentNode) {
    clickHandler();
  }
}

export function readLayoutFile(file: File): Promise<BattleLayout> {
  return file.text().then(parseLayoutJson);
}