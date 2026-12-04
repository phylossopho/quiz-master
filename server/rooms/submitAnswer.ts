import type { Room } from '../../src/types/room';
import { rooms } from './roomStore';
import { applyAnswerDamage } from './applyAnswerDamage';

export interface AnswerResult {
  room: Room;
  correct: boolean;
  correctOption: string;
  explanation: string;
  option: string;
  question: NonNullable<Room['selectedQuestion']>;
  knockedOut: boolean;
}

export function submitAnswer(code: string, playerId: string, option: string): AnswerResult {
  const room = rooms.get(code);
  if (!room) throw new Error('Sala no encontrada');
  if (room.status !== 'playing') throw new Error('La partida no está en curso');
  if (room.phase !== 'answer') throw new Error('No estás en fase de respuesta');
  if (room.turn === playerId) throw new Error('No puedes responder tu propia pregunta');
  if (room.answered) throw new Error('Ya se respondió esta pregunta');

  const question = room.selectedQuestion;
  if (!question) throw new Error('No hay pregunta seleccionada');

  const defender = room.players.find((p) => p.id === playerId);
  if (!defender) throw new Error('Jugador no encontrado');

  const attacker = room.players.find((p) => p.id === room.turn);
  if (!attacker) throw new Error('Atacante no encontrado');

  const correct = option === question.correct;
  room.answered = true;

  // If defender fails → defender takes damage
  // If defender succeeds → attacker takes damage (counterattack)
  if (correct) {
    applyAnswerDamage(defender, attacker, true); // counterattack: attacker takes damage
  } else {
    applyAnswerDamage(defender, attacker, false); // defender takes damage
  }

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
    option,
    question,
    knockedOut
  };
}
