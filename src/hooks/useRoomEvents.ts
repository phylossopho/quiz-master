import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { useSocket } from './useSocket';
import { optionsFor } from '../lib/format';
import type { Room, RoomSnapshot } from '../types/room';
import type { Question } from '../types/question';

const preloadedQuestions = new Map<string, Map<string, { question: Question; options: string[] }>>();

export function useRoomEvents(onError: (message: string | null) => void) {
  const s = useGameStore();
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    const applyRoom = (room: Room) => {
      s.setRoom(room);
      s.setPlayers(room.players);
    };

    const applyRoomSnapshot = (snapshot: RoomSnapshot) => {
      const currentRoom = useGameStore.getState().room;
      if (!currentRoom) return null;
      const room = { ...currentRoom, ...snapshot };
      s.setRoom(room);
      s.setPlayers(room.players);
      return room;
    };

    const onCreated = (payload: { room: Room; playerId: string }) => {
      s.setPlayerId(payload.playerId);
      applyRoom(payload.room);
      s.setMode('multi');
      s.setScreen('lobby');
    };

    const onJoined = (payload: { room: Room; playerId: string }) => {
      s.setPlayerId(payload.playerId);
      applyRoom(payload.room);
      s.setMode('multi');
      s.setScreen('lobby');
    };

    const onUpdate = (room: Room) => applyRoom(room);

    const onStarted = (payload: {
      room: RoomSnapshot;
      questions: Question[];
      preloadedQuestions: Array<{ question: Question; options: string[] }>;
    }) => {
      const previousRoom = useGameStore.getState().room;
      if (!previousRoom) return;
      const room: Room = {
        ...previousRoom,
        ...payload.room,
        assignments: {},
        queues: {},
        questions: []
      };
      applyRoom(room);
      const myId = useGameStore.getState().playerId;
      const cache = new Map<string, { question: Question; options: string[] }>();
      for (const item of payload.preloadedQuestions) cache.set(item.question.id, item);
      preloadedQuestions.set(room.code, cache);
      s.setCombatEffect(null);
      const isAttacker = room.turn === myId;
      if (isAttacker) {
        s.setQuestions(payload.questions);
        s.setOptions([]);
      } else {
        s.setQuestions([]);
        s.setOptions([]);
      }
      s.resetStreak();
      s.setScreen('game');
    };

    const onResolved = (payload: {
      room: RoomSnapshot;
      correct: boolean;
      defenderId: string;
      questions: Question[];
    }) => {
      const room = applyRoomSnapshot(payload.room);
      if (!room) return;
      const current = useGameStore.getState();
      current.registerResult(payload.correct);
      const nonce = Date.now();
      current.setCombatEffect({ correct: payload.correct, defenderId: payload.defenderId, nonce });
      if (room.status === 'playing' && room.turn === current.playerId) {
        current.setQuestions(payload.questions);
        current.setOptions([]);
      } else {
        current.setQuestions([]);
        current.setOptions([]);
      }
      window.setTimeout(() => {
        if (useGameStore.getState().combatEffect?.nonce === nonce) {
          useGameStore.getState().setCombatEffect(null);
        }
      }, 320);
    };

    const onQuestionSelected = (payload: { room: RoomSnapshot; questionId: string }) => {
      const room = applyRoomSnapshot(payload.room);
      if (!room) return;
      const myId = useGameStore.getState().playerId;
      if (room.turn === myId) {
        s.setQuestions([]);
        s.setOptions([]);
        return;
      }
      const cached = preloadedQuestions.get(room.code)?.get(payload.questionId);
      const question = cached?.question;
      if (!question) return;
      s.setRoom({ ...room, selectedQuestion: question });
      s.setQuestions([question]);
      s.setOptions(cached?.options ?? optionsFor(question));
      s.resetStreak();
    };

    const onFinished = (room: RoomSnapshot) => {
      applyRoomSnapshot(room);
      s.setScreen('results');
    };

    const onErrorEvent = (payload: { message: string }) => onError(payload.message);

    socket.on('room:created', onCreated);
    socket.on('room:joined', onJoined);
    socket.on('room:update', onUpdate);
    socket.on('room:started', onStarted);
    socket.on('room:resolved', onResolved);
    socket.on('room:questionSelected', onQuestionSelected);
    socket.on('room:finished', onFinished);
    socket.on('room:error', onErrorEvent);

    return () => {
      socket.off('room:created', onCreated);
      socket.off('room:joined', onJoined);
      socket.off('room:update', onUpdate);
      socket.off('room:started', onStarted);
      socket.off('room:resolved', onResolved);
      socket.off('room:questionSelected', onQuestionSelected);
      socket.off('room:finished', onFinished);
      socket.off('room:error', onErrorEvent);
    };
  }, [socket]);
}
