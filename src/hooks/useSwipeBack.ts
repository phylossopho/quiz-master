import { useEffect, useRef, useCallback } from 'react';
import { useReducedMotion } from './useReducedMotion';
import { NO_SWIPE_SCREENS } from '../lib/navigation/rules';

interface SwipeBackOptions {
  enabled: boolean;
  onBack: () => void;
  currentScreen: string;
}

export function useSwipeBack({ enabled, onBack, currentScreen }: SwipeBackOptions) {
  const reduced = useReducedMotion();
  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (!enabled || reduced) return;
    if (NO_SWIPE_SCREENS.has(currentScreen)) return;

    const target = e.target as HTMLElement;
    if (target.closest('[data-no-swipe]')) return;

    const touch = e.touches[0];
    if (touch.clientX < 30) {
      startXRef.current = touch.clientX;
      startYRef.current = touch.clientY;
    }
  }, [enabled, reduced, currentScreen]);

  const handleTouchEnd = useCallback((e: TouchEvent) => {
    if (startXRef.current === null || startYRef.current === null) return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - startXRef.current;
    const deltaY = Math.abs(touch.clientY - startYRef.current);

    // Horizontal swipe, enough distance, not too vertical
    if (deltaX > 80 && deltaY < 60) {
      onBack();
    }

    startXRef.current = null;
    startYRef.current = null;
  }, [onBack]);

  useEffect(() => {
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchEnd]);
}