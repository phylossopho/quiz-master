import type { ClassId } from '../../types/player';
import { ADVANTAGE_DAMAGE, BASE_DAMAGE, DISADVANTAGE_DAMAGE } from './constants';
import { tierOf, type Tier } from './tier';

const BEATS: Record<Tier, Tier> = { high: 'mid', mid: 'low', low: 'high' };

export function hasAdvantage(attacker: ClassId, defender: ClassId): boolean {
  return BEATS[tierOf(attacker)] === tierOf(defender);
}

export function damageFor(attacker: ClassId, defender: ClassId): number {
  if (hasAdvantage(attacker, defender)) return ADVANTAGE_DAMAGE;
  if (hasAdvantage(defender, attacker)) return DISADVANTAGE_DAMAGE;
  return BASE_DAMAGE;
}

export const applyDamage = (hp: number, dmg: number): number => Math.max(0, hp - dmg);