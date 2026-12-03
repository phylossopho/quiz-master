import { useEffect, useRef, type ReactNode } from 'react';
import { useGameStore } from '../../store/gameStore';
import { applyElementLayout, elementIdAtPoint } from '../../lib/layout';
import type { BattleElementId } from '../../types/layout';
import { LayoutOverlay } from './layout/layout-overlay';

interface Props {
  children: ReactNode;
}

export function LayoutEditor({ children }: Props) {
  const { elements, editing, snap, selectedElement, selectElement, updateElement, commit } =
    useGameStore();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>('[data-lay]').forEach((el) => {
      const id = el.dataset.lay as BattleElementId;
      if (elements[id]) applyElementLayout(el, elements[id]);
    });
  }, [elements]);

  return (
    <div
      ref={rootRef}
      className="battle-shell relative"
      onPointerDownCapture={(event) => {
        if (!editing) return;
        const target = event.target as HTMLElement;
        if (target.closest('[data-layout-overlay]')) return;
        selectElement(elementIdAtPoint(event.clientX, event.clientY));
      }}
    >
      {children}

      {editing && (
        <LayoutOverlay
          containerRef={rootRef}
          selected={selectedElement}
          elements={elements}
          snap={snap}
          updateElement={updateElement}
          commit={commit}
        />
      )}
    </div>
  );
}