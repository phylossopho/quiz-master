import { apply } from './apply';
import { load } from './load';
import type { Theme } from './constants';

export const state: { current: Theme } = { current: load() };
export const listeners = new Set<() => void>();

apply(state.current);