import type { Server, Socket } from 'socket.io';
import type { ClassId } from '../../src/types/player';
import { createRoom } from '../rooms/createRoom';
import { joinRoom } from '../rooms/joinRoom';
import { leaveRoom } from '../rooms/leaveRoom';
import { selectTest } from '../rooms/selectTest';
import { startGame } from '../rooms/startGame';
import { nextRound } from '../rooms/nextRound';
import { submitAnswer } from '../rooms/submitAnswer';
import { selectQuestion } from '../rooms/selectQuestion';
import { rooms } from '../rooms/roomStore';
import { emitToRoom } from './emitToRoom';
import { logger } from '../utils/logger';

interface CreatePayload {
  name: string;
  avatar: ClassId;
}

interface JoinPayload {
  code: string;
  name: string;
  avatar: ClassId;
}

interface AnswerPayload {
  option: string;
}

interface SelectTestPayload {
  test: unknown;
}

function fail(socket: Socket, error: unknown): void {
  const message = error instanceof Error ? error.message : 'Error desconocido';
  socket.emit('room:error', { message });
}

export function registerSocketHandlers(io: Server): void {
  io.on('connection', (socket) => {
    logger('socket', `conectado ${socket.id}`);

    socket.on('room:create', (payload: CreatePayload) => {
      try {
        const room = createRoom(socket.id, payload.name, payload.avatar);
        socket.data.roomCode = room.code;
        socket.join(room.code);
        socket.emit('room:created', { room, playerId: socket.id });
        emitToRoom(io, room.code, 'room:update', room);
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:join', (payload: JoinPayload) => {
      try {
        const room = joinRoom(payload.code, socket.id, payload.name, payload.avatar);
        socket.data.roomCode = room.code;
        socket.join(room.code);
        socket.emit('room:joined', { room, playerId: socket.id });
        emitToRoom(io, room.code, 'room:update', room);
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:selectTest', (payload: SelectTestPayload) => {
      try {
        const code = socket.data.roomCode as string;
        selectTest(code, socket.id, payload.test);
        const room = rooms.get(code);
        if (room) emitToRoom(io, code, 'room:update', room);
        socket.emit('room:testSelected', { ok: true });
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:start', (payload?: { questionCount?: number }) => {
      try {
        const code = socket.data.roomCode as string;
        const room = startGame(code, socket.id, payload?.questionCount);
        emitToRoom(io, code, 'room:started', room);
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:answer', (payload: AnswerPayload) => {
      try {
        const code = socket.data.roomCode as string;
        const result = submitAnswer(code, socket.id, payload.option);
        if (result.knockedOut) {
          emitToRoom(io, code, 'room:finished', result.room);
        } else {
          // Notify the attacker that the defender answered
          const room = result.room;
          emitToRoom(io, code, 'room:answered', {
            room,
            correct: result.correct,
            correctOption: result.correctOption,
            explanation: result.explanation,
            option: result.option,
            question: result.question
          });
          // Notify everyone of the update
          emitToRoom(io, code, 'room:update', room);
        }
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:selectQuestion', (payload: { index: number }) => {
      try {
        const code = socket.data.roomCode as string;
        const result = selectQuestion(code, socket.id, payload.index);
        // Notify the defender of the selected question
        const room = result.room;
        const defender = room.players.find((p) => p.id !== room.turn);
        if (defender) {
          io.to(defender.id).emit('room:questionSelected', {
            room,
            question: result.question
          });
        }
        // Update everyone
        emitToRoom(io, code, 'room:update', room);
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:next', () => {
      try {
        const code = socket.data.roomCode as string;
        const room = nextRound(code, socket.id);
        if (room.status === 'finished') {
          emitToRoom(io, code, 'room:finished', room);
        } else {
          emitToRoom(io, code, 'room:next', room);
          emitToRoom(io, code, 'room:update', room);
        }
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:leave', () => {
      const code = socket.data.roomCode as string;
      if (!code) return;
      const room = leaveRoom(code, socket.id);
      socket.leave(code);
      if (room) emitToRoom(io, code, 'room:update', room);
    });

    socket.on('disconnect', () => {
      const code = socket.data.roomCode as string;
      if (!code) return;
      const room = leaveRoom(code, socket.id);
      if (room) emitToRoom(io, code, 'room:update', room);
    });
  });
}
