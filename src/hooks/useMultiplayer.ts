import { useSocket } from './useSocket';
import type { ClassId } from '../types/player';
import type { TestSet } from '../types/question';

export function useMultiplayer(onError: (message: string | null) => void) {
  const { socket } = useSocket();

  const createRoom = (name: string, avatar: ClassId) => {
    onError(null);
    socket?.emit('room:create', { name, avatar });
  };

  const joinRoom = (code: string, name: string, avatar: ClassId) => {
    onError(null);
    socket?.emit('room:join', { code: code.trim().toUpperCase(), name, avatar });
  };

  const startMulti = (questionCount?: number) => socket?.emit('room:start', { questionCount });
  const selectTest = (test: TestSet) => socket?.emit('room:selectTest', { test });
  const answerMulti = (option: string) => socket?.emit('room:answer', { option });
  const nextMulti = () => socket?.emit('room:next');
  const leaveRoom = () => socket?.emit('room:leave');
  const selectQuestionMulti = (index: number) => socket?.emit('room:selectQuestion', { index });

  return { createRoom, joinRoom, startMulti, selectTest, answerMulti, nextMulti, leaveRoom, selectQuestionMulti };
}