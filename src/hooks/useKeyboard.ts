import { useEffect } from 'react';

export function useKeyboard(onKey: (key: string, event: KeyboardEvent) => void) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => onKey(event.key, event);
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onKey]);
}