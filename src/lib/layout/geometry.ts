import type { BattleElementId, Rect } from '../../types/layout';

export function rectOf(el: HTMLElement, container: HTMLElement): Rect {
  const r = el.getBoundingClientRect();
  const c = container.getBoundingClientRect();
  return {
    left: r.left - c.left,
    top: r.top - c.top,
    right: r.right - c.left,
    bottom: r.bottom - c.top,
    width: r.width,
    height: r.height
  };
}

export function elementIdAtPoint(x: number, y: number): BattleElementId | null {
  const hit = document.elementFromPoint(x, y);
  const el = hit?.closest('[data-lay]') as HTMLElement | null;
  return (el?.dataset.lay as BattleElementId | undefined) ?? null;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}