import type { Room } from '../../src/types/room';
import { ATTACK_CHOICES_PER_TURN } from '../../src/lib/combat';
import { pickQuestions } from '../questions/pickQuestions';
import { rooms } from './roomStore';

export function nextRound(code: string, playerId: string): Room {
  const room = rooms.get(code);
  if (!room) throw new Error('Sala no encontrada');
  if (room.status === 'finished') return room;
  if (room.turn !== playerId) throw new Error('No es tu turno');
  if (room.phase !== 'answer' || !room.answered) {
    throw new Error('La pregunta debe responderse antes de continuar');
  }

  // Draw a fresh offer if fewer than four questions remain.
  const attackerQueue = room.queues[playerId] ?? [];
  if (attackerQueue.length < ATTACK_CHOICES_PER_TURN) {
    const pool = room.assignments[playerId]?.questions ?? [];
    if (pool.length < ATTACK_CHOICES_PER_TURN) {
      throw new Error(`El test debe tener al menos ${ATTACK_CHOICES_PER_TURN} preguntas`);
    }
    room.queues[playerId] = pickQuestions(pool, Math.min(30, pool.length));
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
