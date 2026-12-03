import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

export function useAutoAdvance(onNext: () => void) {
  const settings = useGameStore((s) => s.settings);
  const revealed = useGameStore((s) => s.revealed);
  const screen = useGameStore((s) => s.screen);
  const isMulti = useGameStore((s) => s.mode === 'multi');
  const nextRef = useRef(onNext);
  nextRef.current = onNext;

  useEffect(() => {
    if (!settings.autoAdvance || isMulti || !revealed || screen !== 'game') return;
    const id = window.setTimeout(() => nextRef.current(), settings.autoAdvanceMs);
    return () => window.clearTimeout(id);
  }, [settings.autoAdvance, settings.autoAdvanceMs, isMulti, revealed, screen]);
}