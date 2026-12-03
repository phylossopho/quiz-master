import { THEME_KEY, type Theme } from './constants';
import { apply } from './apply';
import { listeners, state } from './state';

export function setTheme(theme: Theme) {
  state.current = theme;
  localStorage.setItem(THEME_KEY, theme);
  apply(theme);
  listeners.forEach((l) => l());
}