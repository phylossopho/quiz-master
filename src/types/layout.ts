export type BattleElementId =
  | 'status'
  | 'battle'
  | 'background'
  | 'player'
  | 'enemy'
  | 'hud'
  | 'hud-player'
  | 'hud-enemy'
  | 'question'
  | 'answers'
  | 'feedback';

export interface ElementLayout {
  x: number;
  y: number;
  w?: number;
  h?: number;
  s: number;
  z: number;
}

export type BattleLayout = Record<BattleElementId, ElementLayout>;

export interface LayoutConfig {
  version: 2;
  elements: BattleLayout;
}

export type ResizeDir = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

export interface SnapTarget {
  v: number;
  r: Rect | null;
}

export interface SnapTargets {
  xs: SnapTarget[];
  ys: SnapTarget[];
}