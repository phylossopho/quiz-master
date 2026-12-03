import type { ClassId } from '../types/player';
import { AVATARS } from '../data/avatars';

export function randomAvatar(): ClassId {
  return AVATARS[Math.floor(Math.random() * AVATARS.length)];
}