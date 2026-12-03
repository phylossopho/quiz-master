import type { BattleElementId, Rect, SnapTarget, SnapTargets } from '../../types/layout';
import { SNAP_THRESHOLD } from './constants';
import { rectOf } from './geometry';

function addRect(xs: SnapTarget[], ys: SnapTarget[], r: Rect): void {
  xs.push({ v: r.left, r }, { v: r.left + r.width / 2, r }, { v: r.right, r });
  ys.push({ v: r.top, r }, { v: r.top + r.height / 2, r }, { v: r.bottom, r });
}

export function calcularTargets(
  container: HTMLElement,
  selected: BattleElementId
): SnapTargets {
  const xs: SnapTarget[] = [];
  const ys: SnapTarget[] = [];
  const nodes = container.querySelectorAll<HTMLElement>('[data-lay]');
  nodes.forEach((el) => {
    if (el.dataset.lay === selected) return;
    addRect(xs, ys, rectOf(el, container));
  });
  const w = container.clientWidth;
  const h = container.clientHeight;
  xs.push({ v: 0, r: null }, { v: w / 2, r: null }, { v: w, r: null });
  ys.push({ v: 0, r: null }, { v: h / 2, r: null }, { v: h, r: null });
  return { xs, ys };
}

export function mejorIman(
  candidates: number[],
  targets: SnapTarget[],
  threshold = SNAP_THRESHOLD
): number | null {
  let best: number | null = null;
  for (const c of candidates) {
    for (const t of targets) {
      const d = t.v - c;
      if (Math.abs(d) <= threshold && (best === null || Math.abs(d) < Math.abs(best))) {
        best = d;
      }
    }
  }
  return best;
}

export function lineasCoincidentes(
  candidates: number[],
  targets: SnapTarget[]
): SnapTarget[] {
  const out: SnapTarget[] = [];
  for (const t of targets) {
    if (candidates.some((c) => Math.abs(t.v - c) < 0.5)) out.push(t);
  }
  return out;
}