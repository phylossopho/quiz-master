import type { ElementLayout } from '../../types/layout';

export function applyElementLayout(el: HTMLElement, l: ElementLayout): void {
  el.style.translate = `${l.x || 0}px ${l.y || 0}px`;
  el.style.scale = String(l.s ?? 1);
  el.style.transformOrigin = 'center';
  el.style.zIndex = String(l.z ?? 1);

  if (l.w) {
    el.style.width = `${l.w}px`;
    el.style.maxWidth = 'none';
  } else {
    el.style.width = '';
    el.style.maxWidth = '';
  }

  if (l.h) {
    el.style.height = `${l.h}px`;
    el.style.minHeight = `${l.h}px`;
  } else {
    el.style.height = '';
    el.style.minHeight = '';
  }
}