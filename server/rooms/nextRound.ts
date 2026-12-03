import type { Room } from '../../src/types/room';
import { rooms } from './roomStore';

export function nextRound(code: string, playerId: string): Room {
  const room = rooms.get(code);
  if (!room) throw new Error('Sala no encontrada');
  if (room.hostId !== playerId) throw new Error('Solo el host puede avanzar');
  if (room.status === 'finished') return room;

  room.current += 1;
  if (room.current >= room.questions.length) {
    room.status = 'finished';
  }
  return room;
}