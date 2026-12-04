import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { useSocket } from './useSocket';
import { optionsFor } from '../lib/format';
import type { Room } from '../types/room';
import type { Question } from '../types/question';

export function useRoomEvents(onError: (message: string | null) => void) {
  const s = useGameStore();
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    const applyRoom = (room: Room) => {
      s.setRoom(room);
      s.setPlayers(room.players);
    };

    const queueForMe = (room: Room) => {
      const myId = useGameStore.getState().playerId;
      return (myId && room.queues[myId]) || room.questions;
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

    const onStarted = (room: Room) => {
      applyRoom(room);
      const myId = useGameStore.getState().playerId;
      const isAttacker = room.turn === myId;
      if (isAttacker) {
        const queue = queueForMe(room);
        s.setQuestions(queue);
        s.setOptions(optionsFor(queue[0]));
      } else {
        s.setQuestions([]);
        s.setOptions([]);
      }
      s.resetStreak();
      s.setScreen('game');
    };

    const onAnswered = (payload: {
      room: Room;
      correct: boolean;
      correctOption: string;
      explanation: string;
      option: string;
      question: Question;
    }) => {
      applyRoom(payload.room);
      const current = useGameStore.getState();
      current.setQuestions([payload.question]);
      current.setOptions(optionsFor(payload.question));
      current.select(payload.option);
      current.registerResult(payload.correct);
      current.reveal();
    };

    const onQuestionSelected = (payload: { room: Room; question: Question }) => {
      applyRoom(payload.room);
      const q = payload.question;
      s.setQuestions([q]);
      s.setOptions(optionsFor(q));
      s.resetStreak();
    };

    const onNext = (room: Room) => {
      applyRoom(room);
      const myId = useGameStore.getState().playerId;
      if (room.turn !== myId) {
        s.setQuestions([]);
        s.setOptions([]);
        return;
      }
      const queue = queueForMe(room);
      s.setQuestions(queue);
      if (queue[0]) {
        s.setOptions(optionsFor(queue[0]));
      }
    };

    const onFinished = (room: Room) => {
      applyRoom(room);
      s.setScreen('results');
    };

    const onErrorEvent = (payload: { message: string }) => onError(payload.message);

    socket.on('room:created', onCreated);
    socket.on('room:joined', onJoined);
    socket.on('room:update', onUpdate);
    socket.on('room:started', onStarted);
    socket.on('room:answered', onAnswered);
    socket.on('room:questionSelected', onQuestionSelected);
    socket.on('room:next', onNext);
    socket.on('room:finished', onFinished);
    socket.on('room:error', onErrorEvent);

    return () => {
      socket.off('room:created', onCreated);
      socket.off('room:joined', onJoined);
      socket.off('room:update', onUpdate);
      socket.off('room:started', onStarted);
      socket.off('room:answered', onAnswered);
      socket.off('room:questionSelected', onQuestionSelected);
      socket.off('room:next', onNext);
      socket.off('room:finished', onFinished);
      socket.off('room:error', onErrorEvent);
    };
  }, [socket]);
}
