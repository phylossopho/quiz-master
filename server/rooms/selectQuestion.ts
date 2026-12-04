import type { Room } from '../../src/types/room';
import type { Question } from '../../src/types/question';
import { ATTACK_CHOICES_PER_TURN } from '../../src/lib/combat';
import { rooms } from './roomStore';

export interface SelectQuestionResult {
  room: Room;
  question: Question;
}

export function selectQuestion(code: string, playerId: string, questionIndex: number): SelectQuestionResult {
  const room = rooms.get(code);
  if (!room) throw new Error('Sala no encontrada');
  if (room.status !== 'playing') throw new Error('La partida no está en curso');
  if (room.turn !== playerId) throw new Error('No es tu turno');
  if (room.phase !== 'select') throw new Error('No estás en fase de selección');

  const queue = room.queues[playerId];
  const offerSize = Math.min(ATTACK_CHOICES_PER_TURN, queue?.length ?? 0);
  if (!queue || questionIndex < 0 || questionIndex >= offerSize) {
    throw new Error('Pregunta no válida');
  }

  const question = queue[questionIndex];
  room.selectedQuestion = question;
  room.phase = 'answer';
  room.answered = false;

  // Consume this four-question offer; unchosen options return on a later draw.
  queue.splice(0, offerSize);

  return { room, question };
}
