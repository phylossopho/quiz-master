import { useEffect } from 'react';
import type { Screen } from '../types/game';

export function useScreenHistory(
  screen: Screen,
  setScreen: (screen: Screen) => void,
  beforeBack?: (next: Screen) => boolean
): void {
  useEffect(() => {
    if (window.history.state?.screen !== screen) {
      window.history.pushState({ ...window.history.state, screen }, '');
    }
  }, [screen]);

  useEffect(() => {
    const onPop = (event: PopStateEvent) => {
      const next = event.state?.screen as Screen | undefined;
      if (!next || next === screen) return;
      if (beforeBack && !beforeBack(next)) {
        window.history.pushState({ ...window.history.state, screen }, '');
        return;
      }
      setScreen(next);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [screen, setScreen, beforeBack]);
}