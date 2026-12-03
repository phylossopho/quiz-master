import { useSyncExternalStore } from 'react';
import { state } from './state';
import { subscribe } from './subscribe';
import type { Theme } from './constants';

export function useTheme(): Theme {
  return useSyncExternalStore(
    subscribe,
    () => state.current,
    () => state.current
  );
}