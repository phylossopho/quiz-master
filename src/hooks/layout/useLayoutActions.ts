import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';
import type {
  BattleElementId,
  BattleLayout,
  ElementLayout,
  Rect,
  ResizeDir,
  SnapTarget,
  SnapTargets
} from '../../types/layout';
import { applyElementLayout, clamp, lineasCoincidentes, mejorIman, rectOf, MIN_SIZE, MIN_SCALE, MAX_SCALE } from '../../lib/layout';

interface Action {
  tipo: 'move' | 'resize' | 'scale';
  dir?: ResizeDir;
  x0: number;
  y0: number;
  rect0: Rect;
  l0: ElementLayout;
  s0: number;
  d0: number;
  targets: SnapTargets;
}

export interface LayoutActions {
  rect: Rect | null;
  guides: { xs: SnapTarget[]; ys: SnapTarget[] };
  startMove: (event: ReactPointerEvent) => void;
  startResize: (event: ReactPointerEvent, dir: ResizeDir) => void;
  startScale: (event: ReactPointerEvent) => void;
}

interface Params {
  containerRef: RefObject<HTMLElement>;
  selected: BattleElementId | null;
  elements: BattleLayout;
  snap: boolean;
  updateElement: (id: BattleElementId, patch: Partial<ElementLayout>) => void;
  commit: () => void;
}

export function useLayoutActions({
  containerRef,
  selected,
  elements,
  snap,
  updateElement,
  commit
}: Params): LayoutActions {
  const [rect, setRect] = useState<Rect | null>(null);
  const [guides, setGuides] = useState<{ xs: SnapTarget[]; ys: SnapTarget[] }>({ xs: [], ys: [] });
  const actionRef = useRef<Action | null>(null);
  const elementsRef = useRef(elements);
  elementsRef.current = elements;

  const refreshRect = useCallback(() => {
    const container = containerRef.current;
    if (!container || !selected) {
      setRect(null);
      return;
    }
    const el = container.querySelector<HTMLElement>(`[data-lay="${selected}"]`);
    setRect(el ? rectOf(el, container) : null);
  }, [containerRef, selected]);

  useEffect(() => {
    refreshRect();
    const onReflow = () => refreshRect();
    window.addEventListener('resize', onReflow);
    window.addEventListener('scroll', onReflow, true);
    return () => {
      window.removeEventListener('resize', onReflow);
      window.removeEventListener('scroll', onReflow, true);
    };
  }, [refreshRect]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const a = actionRef.current;
      const container = containerRef.current;
      if (!a || !container || !selected) return;
      const l0 = a.l0;
      const r = a.rect0;
      const dx = event.clientX - a.x0;
      const dy = event.clientY - a.y0;
      let next: ElementLayout;
      let lx: SnapTarget[] = [];
      let ly: SnapTarget[] = [];

      if (a.tipo === 'scale') {
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dist = Math.hypot(event.clientX - container.getBoundingClientRect().left - cx, event.clientY - container.getBoundingClientRect().top - cy);
        const s = clamp((a.s0 * dist) / a.d0, MIN_SCALE, MAX_SCALE);
        next = { ...l0, s: Math.round(s * 100) / 100 };
      } else if (a.tipo === 'move') {
        let nl = r.left + dx;
        let nt = r.top + dy;
        let ddx = dx;
        let ddy = dy;
        if (snap) {
          const bx = mejorIman([nl, nl + r.width / 2, nl + r.width], a.targets.xs);
          if (bx !== null) { ddx += bx; nl += bx; }
          const by = mejorIman([nt, nt + r.height / 2, nt + r.height], a.targets.ys);
          if (by !== null) { ddy += by; nt += by; }
        }
        next = { ...l0, x: Math.round(l0.x + ddx), y: Math.round(l0.y + ddy) };
        if (snap) {
          lx = lineasCoincidentes([nl, nl + r.width / 2, nl + r.width], a.targets.xs);
          ly = lineasCoincidentes([nt, nt + r.height / 2, nt + r.height], a.targets.ys);
        }
      } else {
        const dir = a.dir as ResizeDir;
        let L = r.left;
        let T = r.top;
        let R = r.right;
        let B = r.bottom;
        if (dir.includes('e')) R += dx;
        if (dir.includes('w')) L += dx;
        if (dir.includes('s')) B += dy;
        if (dir.includes('n')) T += dy;
        if (snap) {
          if (dir.includes('e')) { const s = mejorIman([R], a.targets.xs); if (s !== null) R += s; }
          if (dir.includes('w')) { const s = mejorIman([L], a.targets.xs); if (s !== null) L += s; }
          if (dir.includes('s')) { const s = mejorIman([B], a.targets.ys); if (s !== null) B += s; }
          if (dir.includes('n')) { const s = mejorIman([T], a.targets.ys); if (s !== null) T += s; }
        }
        if (R - L < MIN_SIZE) { if (dir.includes('w')) L = R - MIN_SIZE; else R = L + MIN_SIZE; }
        if (B - T < MIN_SIZE) { if (dir.includes('n')) T = B - MIN_SIZE; else B = T + MIN_SIZE; }
        const esc = l0.s || 1;
        next = {
          ...l0,
          x: Math.round(l0.x + (L - r.left)),
          y: Math.round(l0.y + (T - r.top))
        };
        if (dir.includes('e') || dir.includes('w')) next.w = Math.max(MIN_SIZE, Math.round((R - L) / esc));
        if (dir.includes('n') || dir.includes('s')) next.h = Math.max(MIN_SIZE, Math.round((B - T) / esc));
        if (snap) {
          const cx: number[] = [];
          const cy: number[] = [];
          if (dir.includes('e')) cx.push(R);
          if (dir.includes('w')) cx.push(L);
          if (dir.includes('s')) cy.push(B);
          if (dir.includes('n')) cy.push(T);
          lx = lineasCoincidentes(cx, a.targets.xs);
          ly = lineasCoincidentes(cy, a.targets.ys);
        }
      }

      const el = container.querySelector<HTMLElement>(`[data-lay="${selected}"]`);
      if (el) applyElementLayout(el, next);
      updateElement(selected, next);
      setGuides({ xs: lx, ys: ly });
      setRect(rectOf(el ?? container, container));
    };

    const onUp = () => {
      if (!actionRef.current) return;
      actionRef.current = null;
      setGuides({ xs: [], ys: [] });
      commit();
      refreshRect();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [containerRef, selected, snap, updateElement, commit, refreshRect]);

  const begin = (event: ReactPointerEvent, tipo: Action['tipo'], dir?: ResizeDir) => {
    if (!selected) return;
    event.preventDefault();
    event.stopPropagation();
    const container = containerRef.current;
    if (!container) return;
    const el = container.querySelector<HTMLElement>(`[data-lay="${selected}"]`);
    if (!el) return;
    const r = rectOf(el, container);
    const l0 = elementsRef.current[selected];
    const cr = container.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const d0 = Math.max(24, Math.hypot(event.clientX - cr.left - cx, event.clientY - cr.top - cy));
    actionRef.current = {
      tipo,
      dir,
      x0: event.clientX,
      y0: event.clientY,
      rect0: r,
      l0,
      s0: l0.s || 1,
      d0,
      targets: { xs: [], ys: [] }
    };
    if (tipo !== 'scale') {
      const containerEl = container;
      const targets: SnapTargets = { xs: [], ys: [] };
      containerEl.querySelectorAll<HTMLElement>('[data-lay]').forEach((node) => {
        if (node.dataset.lay === selected) return;
        const rr = rectOf(node, containerEl);
        targets.xs.push({ v: rr.left, r: rr }, { v: rr.left + rr.width / 2, r: rr }, { v: rr.right, r: rr });
        targets.ys.push({ v: rr.top, r: rr }, { v: rr.top + rr.height / 2, r: rr }, { v: rr.bottom, r: rr });
      });
      targets.xs.push({ v: 0, r: null }, { v: containerEl.clientWidth / 2, r: null }, { v: containerEl.clientWidth, r: null });
      targets.ys.push({ v: 0, r: null }, { v: containerEl.clientHeight / 2, r: null }, { v: containerEl.clientHeight, r: null });
      actionRef.current.targets = targets;
    }
  };

  return {
    rect,
    guides,
    startMove: (event) => begin(event, 'move'),
    startResize: (event, dir) => begin(event, 'resize', dir),
    startScale: (event) => begin(event, 'scale')
  };
}