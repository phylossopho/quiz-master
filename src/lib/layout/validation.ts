import type { BattleLayout } from '../../types/layout';
import { BATTLE_ELEMENT_IDS, MAX_SCALE, MIN_SCALE } from './constants';

export function isBattleLayout(value: unknown): value is BattleLayout {
  if (!value || typeof value !== 'object') return false;
  const map = value as Record<string, unknown>;
  return BATTLE_ELEMENT_IDS.every((id) => {
    const l = map[id];
    if (!l || typeof l !== 'object') return false;
    const { x, y, s, z } = l as { x: number; y: number; s: number; z: number };
    if (![x, y, s, z].every((n) => typeof n === 'number' && Number.isFinite(n))) return false;
    return s >= MIN_SCALE && s <= MAX_SCALE;
  });
}