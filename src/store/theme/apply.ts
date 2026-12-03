import type { Theme } from './constants';

export function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}