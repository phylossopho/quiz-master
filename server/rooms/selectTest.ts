import type { TestSet } from '../../src/types/question';
import { isTestSet } from '../../src/lib/tests/validation';
import { rooms } from './roomStore';

export function selectTest(code: string, playerId: string, test: unknown): void {
  const room = rooms.get(code);
  if (!room) throw new Error('Sala no encontrada');
  if (room.status !== 'lobby') throw new Error('La partida ya empezó');
  if (!room.players.some((player) => player.id === playerId)) {
    throw new Error('Jugador no encontrado');
  }
  if (!isTestSet(test) || test.questions.length === 0) {
    throw new Error('Test inválido');
  }
  const assignment: TestSet = {
    ...test,
    questions: test.questions.map((question, index) => ({
      ...question,
      id: `${test.id}-${question.id || index + 1}`
    }))
  };
  room.assignments[playerId] = assignment;
}