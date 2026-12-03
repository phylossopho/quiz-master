import type { Player } from './player';
import type { Question, TestSet } from './question';

export type RoomStatus = 'lobby' | 'playing' | 'finished';

export interface Room {
  code: string;
  hostId: string;
  players: Player[];
  questions: Question[];
  current: number;
  status: RoomStatus;
  backgroundIndex: number;
  finishedBy?: 'ko';
  assignments: Record<string, TestSet>;
  queues: Record<string, Question[]>;
}