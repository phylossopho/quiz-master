import type { RefObject } from 'react';
import type { BattleElementId, BattleLayout, ElementLayout, ResizeDir } from '../../../types/layout';
import { useLayoutActions } from '../../../hooks/layout/useLayoutActions';
import { LayoutGuides } from './layout-guides';

const DIRS: Array<{ dir: ResizeDir; className: string; label: string }> = [
  { dir: 'n', className: 'top-[-9px] left-1/2 -translate-x-1/2 cursor-ns-resize', label: 'arriba' },
  { dir: 's', className: 'bottom-[-9px] left-1/2 -translate-x-1/2 cursor-ns-resize', label: 'abajo' },
  { dir: 'e', className: 'right-[-9px] top-1/2 -translate-y-1/2 cursor-ew-resize', label: 'derecha' },
  { dir: 'w', className: 'left-[-9px] top-1/2 -translate-y-1/2 cursor-ew-resize', label: 'izquierda' },
  { dir: 'ne', className: 'top-[-9px] right-[-9px] cursor-nesw-resize', label: 'superior derecha' },
  { dir: 'nw', className: 'top-[-9px] left-[-9px] cursor-nwse-resize', label: 'superior izquierda' },
  { dir: 'se', className: 'bottom-[-9px] right-[-9px] cursor-nwse-resize', label: 'inferior derecha' },
  { dir: 'sw', className: 'bottom-[-9px] left-[-9px] cursor-nesw-resize', label: 'inferior izquierda' }
];

interface Props {
  containerRef: RefObject<HTMLElement>;
  selected: BattleElementId | null;
  elements: BattleLayout;
  snap: boolean;
  updateElement: (id: BattleElementId, patch: Partial<ElementLayout>) => void;
  commit: () => void;
}

export function LayoutOverlay({ containerRef, selected, elements, snap, updateElement, commit }: Props) {
  const { rect, guides, startMove, startResize, startScale } = useLayoutActions({
    containerRef,
    selected,
    elements,
    snap,
    updateElement,
    commit
  });

  if (!rect) return null;

  return (
    <div data-layout-overlay className="pointer-events-none absolute inset-0 z-50">
      <div
        data-testid="layout-selection"
        className="pointer-events-auto absolute border-2 border-accent"
        style={{
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
          touchAction: 'none',
          userSelect: 'none',
          WebkitUserSelect: 'none'
        }}
      >
        <div
          className="absolute inset-0 cursor-move"
          onPointerDown={startMove}
          role="presentation"
        />

        {DIRS.map((h) => (
          <div
            key={h.dir}
            role="button"
            aria-label={`Redimensionar ${selected} por ${h.label}`}
            className={`pointer-events-auto absolute h-[18px] w-[18px] rounded-sm border border-white bg-accent ${h.className}`}
            onPointerDown={(event) => startResize(event, h.dir)}
          />
        ))}

        <button
          type="button"
          aria-label={`Escalar ${selected}`}
          title="Arrastra para escalar (doble clic: 100 %)"
          className="pointer-events-auto absolute bottom-[-38px] left-1/2 flex h-7 w-7 -translate-x-1/2 cursor-nwse-resize items-center justify-center rounded-full border-2 border-accent bg-white text-accent"
          onPointerDown={startScale}
          onDoubleClick={() => updateElement(selected as BattleElementId, { s: 1 })}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path d="M4 20h6v-2H6v-4H4zM20 4h-6v2h4v4h2z" fill="currentColor" />
          </svg>
        </button>
      </div>

      <LayoutGuides xs={guides.xs} ys={guides.ys} />
    </div>
  );
}
