import type { Room } from '../../src/types/room';
import type { Question } from '../../src/types/question';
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
  if (!queue || questionIndex < 0 || questionIndex >= queue.length) {
    throw new Error('Pregunta no válida');
  }

  const question = queue[questionIndex];
  room.selectedQuestion = question;
  room.phase = 'answer';
  room.answered = false;

  // Remove the question from the queue
  queue.splice(questionIndex, 1);

  return { room, question };
}