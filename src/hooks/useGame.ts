import { useState } from 'react';
import { useStartSingle } from './single/useStartSingle';
import { useAnswerSingle } from './single/useAnswerSingle';
import { useNextSingle } from './single/useNextSingle';
import { useMultiplayer } from './useMultiplayer';
import { useRoomEvents } from './useRoomEvents';

export function useGame() {
  const [error, setError] = useState<string | null>(null);

  const startSingle = useStartSingle(setError);
  const answer = useAnswerSingle();
  const next = useNextSingle();
  const multi = useMultiplayer(setError);
  useRoomEvents(setError);

  return { error, startSingle, answer, next, ...multi };
}