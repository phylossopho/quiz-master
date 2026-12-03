import { THEME_KEY, VALID_THEMES, type Theme } from './constants';

export function load(): Theme {
  const saved = localStorage.getItem(THEME_KEY) as Theme | null;
  return saved && VALID_THEMES.includes(saved) ? saved : 'light';
}