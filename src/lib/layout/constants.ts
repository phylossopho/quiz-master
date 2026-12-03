import type { BattleElementId, BattleLayout } from '../../types/layout';

export const STORAGE_KEY = 'batalla-rpg-layout-v2';
export const MIN_SIZE = 30;
export const SNAP_THRESHOLD = 6;
export const MIN_SCALE = 0.4;
export const MAX_SCALE = 3;

export const BATTLE_ELEMENT_IDS: BattleElementId[] = [
  'status',
  'battle',
  'background',
  'player',
  'enemy',
  'hud',
  'hud-player',
  'hud-enemy',
  'question',
  'answers',
  'feedback'
];

const base = { x: 0, y: 0, s: 1, z: 1 };

export const DEFAULT_ELEMENTS: BattleLayout = {
  status: { ...base, z: 5 },
  battle: { ...base },
  background: { ...base },
  player: { ...base, z: 3 },
  enemy: { ...base, z: 3 },
  hud: { ...base, z: 4 },
  'hud-player': { ...base, z: 4 },
  'hud-enemy': { ...base, z: 4 },
  question: { ...base, z: 2 },
  answers: { ...base, z: 2 },
  feedback: { ...base, z: 2 }
};