import type { ClassId, Player } from '../../src/types/player';
import type { Room } from '../../src/types/room';
import { MAX_HP } from '../../src/lib/combat';
import { env } from '../config/env';
import { rooms } from './roomStore';

export function joinRoom(
  code: string,
  playerId: string,
  name: string,
  avatar: ClassId
): Room {
  const room = rooms.get(code);
  if (!room) throw new Error('Sala no encontrada');
  if (room.status !== 'lobby') throw new Error('La partida ya empezó');
  if (room.players.some((p) => p.id === playerId)) return room;
  if (room.players.length >= env.maxPlayers) throw new Error('Sala llena');

  const player: Player = { id: playerId, name, avatar, connected: true, hp: MAX_HP };
  room.players.push(player);
  return room;
}