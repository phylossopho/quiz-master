import type { ClassId, Player } from '../../src/types/player';
import type { Room } from '../../src/types/room';
import { MAX_HP } from '../../src/lib/combat';
import { generateRoomCode } from '../utils/generateRoomCode';
import { rooms } from './roomStore';

export function createRoom(hostId: string, name: string, avatar: ClassId): Room {
  let code = generateRoomCode();
  while (rooms.has(code)) code = generateRoomCode();

  const player: Player = { id: hostId, name, avatar, connected: true, hp: MAX_HP };
  const room: Room = {
    code,
    hostId,
    players: [player],
    questions: [],
    current: 0,
    status: 'lobby',
    backgroundIndex: 1,
    assignments: {},
    queues: {},
    turn: hostId,
    phase: 'select',
    selectedQuestion: null,
    answered: false
  };
  rooms.set(code, room);
  return room;
}