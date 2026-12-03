import { CLASSES, type ClassId } from '../types/player';

export function classNameOf(id: ClassId): string {
  return CLASSES.find((c) => c.id === id)?.name ?? 'Enemigo';
}

export function enemyLabel(id: ClassId, playerName?: string | null): string {
  const name = classNameOf(id);
  return playerName ? `${name} · ${playerName}` : name;
}