import type { Room } from '../../src/types/room';
import { env } from '../config/env';
import { ATTACK_CHOICES_PER_TURN, MAX_HP } from '../../src/lib/combat';
import { pickQuestions } from '../questions/pickQuestions';
import { rooms } from './roomStore';

export function startGame(code: string, playerId: string, questionCount?: number): Room {
  const room = rooms.get(code);
  if (!room) throw new Error('Sala no encontrada');
  if (room.hostId !== playerId) throw new Error('Solo el host puede iniciar');
  if (room.players.length < 2) throw new Error('Se necesitan al menos 2 jugadores');

  const missing = room.players.find((player) => !room.assignments[player.id]);
  if (missing) throw new Error(`Falta el test de ${missing.name}`);

  room.players = room.players.map((p) => ({ ...p, hp: MAX_HP }));
  const available = room.players.map((player) => room.assignments[player.id].questions.length);
  if (available.some((count) => count < ATTACK_CHOICES_PER_TURN)) {
    throw new Error(`Cada test debe tener al menos ${ATTACK_CHOICES_PER_TURN} preguntas`);
  }
  const requested = questionCount ?? env.questionsPerRound;
  const clamped = Math.max(15, Math.min(30, requested));
  const count = Math.max(0, Math.min(clamped, ...available));
  if (count === 0) throw new Error('Los tests no tienen preguntas suficientes');
  room.queues = {};
  for (const player of room.players) {
    const assignment = room.assignments[player.id];
    room.queues[player.id] = pickQuestions(assignment.questions, count);
  }
  room.questions = room.queues[room.hostId] ?? [];
  room.current = 0;
  room.status = 'playing';
  room.finishedBy = undefined;
  room.backgroundIndex = 1 + Math.floor(Math.random() * 12);
  room.turn = room.players[Math.floor(Math.random() * room.players.length)].id;
  room.phase = 'select';
  room.selectedQuestion = null;
  room.answered = false;
  return room;
}
