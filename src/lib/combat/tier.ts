import type { ClassId } from '../../types/player';

export type Tier = 'high' | 'mid' | 'low';

const HIGH: ClassId[] = ['caballero', 'caballera', 'guerrero', 'guerrera'];
const MID: ClassId[] = ['mago', 'maga', 'clerigo', 'sacerdotisa'];

export function tierOf(id: ClassId): Tier {
  if (HIGH.includes(id)) return 'high';
  if (MID.includes(id)) return 'mid';
  return 'low';
}