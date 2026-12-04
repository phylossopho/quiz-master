import type { Player } from './player';
import type { Question, TestSet } from './question';

export type RoomStatus = 'lobby' | 'playing' | 'finished';

export type RoomPhase = 'select' | 'answer';

export interface Room {
  code: string;
  hostId: string;
  players: Player[];
  questions: Question[];
  current: number;
  status: RoomStatus;
  backgroundIndex: number;
  finishedBy?: 'ko' | 'timeout' | 'questions';
  assignments: Record<string, TestSet>;
  queues: Record<string, Question[]>;
  turn: string;
  phase: RoomPhase;
  selectedQuestion: Question | null;
  answered: boolean;
}

export type RoomSnapshot = Pick<
  Room,
  'code' | 'hostId' | 'players' | 'current' | 'status' | 'backgroundIndex' |
  'finishedBy' | 'turn' | 'phase' | 'answered'
> & { selectedQuestion: null };
