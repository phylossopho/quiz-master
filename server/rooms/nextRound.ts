import type { Room } from '../../src/types/room';
import { rooms } from './roomStore';

export function nextRound(code: string, playerId: string): Room {
  const room = rooms.get(code);
  if (!room) throw new Error('Sala no encontrada');
  if (room.status === 'finished') return room;
  if (room.turn !== playerId) throw new Error('No es tu turno');

  // Check if any player has questions left
  const attackerQueue = room.queues[playerId];
  const hasQuestions = attackerQueue && attackerQueue.length > 0;

  if (!hasQuestions) {
    // No more questions → finish by highest HP
    room.status = 'finished';
    room.finishedBy = 'questions';
    return room;
  }

  // Swap turn
  const opponent = room.players.find((p) => p.id !== playerId);
  if (opponent) {
    room.turn = opponent.id;
  }
  room.phase = 'select';
  room.selectedQuestion = null;
  room.answered = false;
  room.current += 1;

  return room;
}