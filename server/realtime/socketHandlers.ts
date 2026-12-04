import type { Server, Socket } from 'socket.io';
import type { ClassId } from '../../src/types/player';
import type { Room } from '../../src/types/room';
import type { Question } from '../../src/types/question';
import { optionsFor } from '../../src/lib/format';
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

function roomSnapshot(room: Room) {
  return {
    code: room.code,
    hostId: room.hostId,
    players: room.players,
    current: room.current,
    status: room.status,
    backgroundIndex: room.backgroundIndex,
    finishedBy: room.finishedBy,
    turn: room.turn,
    phase: room.phase,
    selectedQuestion: null,
    answered: room.answered
  };
}

function questionPreview(question: Question): Question {
  return {
    ...question,
    correct: '',
    distractors: ['', '', ''],
    explanation: ''
  };
}

function lobbySnapshot(room: Room): Room {
  return {
    ...room,
    assignments: Object.fromEntries(
      Object.entries(room.assignments).map(([playerId, test]) => [playerId, { ...test, questions: [], drafts: undefined, warnings: undefined }])
    ),
    queues: {},
    questions: [],
    selectedQuestion: null
  };
}

function emitLobbyUpdate(io: Server, code: string, room: Room): void {
  emitToRoom(io, code, 'room:update', lobbySnapshot(room));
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
        socket.emit('room:created', { room: lobbySnapshot(room), playerId: socket.id });
        emitLobbyUpdate(io, room.code, room);
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:join', (payload: JoinPayload) => {
      try {
        const room = joinRoom(payload.code, socket.id, payload.name, payload.avatar);
        socket.data.roomCode = room.code;
        socket.join(room.code);
        socket.emit('room:joined', { room: lobbySnapshot(room), playerId: socket.id });
        emitLobbyUpdate(io, room.code, room);
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:selectTest', (payload: SelectTestPayload) => {
      try {
        const code = socket.data.roomCode as string;
        selectTest(code, socket.id, payload.test);
        const room = rooms.get(code);
        if (room) emitLobbyUpdate(io, code, room);
        socket.emit('room:testSelected', { ok: true });
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:start', (payload?: { questionCount?: number }) => {
      try {
        const code = socket.data.roomCode as string;
        const room = startGame(code, socket.id, payload?.questionCount);
        for (const player of room.players) {
          const opponentId = room.players.find((candidate) => candidate.id !== player.id)?.id;
          const opponentQuestions = opponentId ? room.assignments[opponentId]?.questions ?? [] : [];
          io.to(player.id).emit('room:started', {
            room: roomSnapshot(room),
            questions: (room.queues[player.id] ?? []).map(questionPreview),
            preloadedQuestions: opponentQuestions.map((question) => ({
              question: questionPreview(question),
              options: optionsFor(question)
            }))
          });
        }
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:answer', (payload: AnswerPayload) => {
      try {
        const code = socket.data.roomCode as string;
        const result = submitAnswer(code, socket.id, payload.option);
        const room = result.knockedOut ? result.room : nextRound(code, result.room.turn);
        for (const player of room.players) {
          io.to(player.id).emit('room:resolved', {
            room: roomSnapshot(room),
            correct: result.correct,
            defenderId: socket.id,
            questions: room.turn === player.id ? room.queues[player.id] ?? [] : []
          });
        }
        if (result.knockedOut) emitToRoom(io, code, 'room:finished', roomSnapshot(room));
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:selectQuestion', (payload: { index: number }) => {
      try {
        const code = socket.data.roomCode as string;
        const result = selectQuestion(code, socket.id, payload.index);
        const room = result.room;
        emitToRoom(io, code, 'room:questionSelected', {
          room: roomSnapshot(room),
          questionId: result.question.id
        });
      } catch (error) {
        fail(socket, error);
      }
    });

    socket.on('room:leave', () => {
      const code = socket.data.roomCode as string;
      if (!code) return;
      const room = leaveRoom(code, socket.id);
      socket.leave(code);
      if (room) emitLobbyUpdate(io, code, room);
    });

    socket.on('disconnect', () => {
      const code = socket.data.roomCode as string;
      if (!code) return;
      const room = leaveRoom(code, socket.id);
      if (room) emitLobbyUpdate(io, code, room);
    });
  });
}
