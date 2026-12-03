import { listeners } from './state';

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}