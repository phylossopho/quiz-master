import type { Room } from '../../src/types/room';
import { rooms } from './roomStore';
import { applyAnswerDamage } from './applyAnswerDamage';

export interface AnswerResult {
  room: Room;
  correct: boolean;
  correctOption: string;
  explanation: string;
  knockedOut: boolean;
}

export function submitAnswer(code: string, playerId: string, option: string): AnswerResult {
  const room = rooms.get(code);
  if (!room) throw new Error('Sala no encontrada');
  if (room.status !== 'playing') throw new Error('La partida no está en curso');

  const question = room.queues[playerId]?.[room.current] ?? room.questions[room.current];
  if (!question) throw new Error('No hay pregunta actual');
  const player = room.players.find((p) => p.id === playerId);
  if (!player) throw new Error('Jugador no encontrado');

  const opponent = room.players.find((p) => p.id !== playerId);
  const correct = option === question.correct;

  if (opponent) applyAnswerDamage(player, opponent, correct);

  const knockedOut = room.players.some((p) => p.hp <= 0);
  if (knockedOut) {
    room.status = 'finished';
    room.finishedBy = 'ko';
  }

  return {
    room,
    correct,
    correctOption: question.correct,
    explanation: question.explanation,
    knockedOut
  };
}