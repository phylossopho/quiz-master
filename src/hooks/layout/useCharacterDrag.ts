import type { CSSProperties, MouseEventHandler, PointerEventHandler } from 'react';
import { useCallback, useRef } from 'react';

export interface UseCharacterDragProps {
  onDrag: (dx: number) => void;
  onEnd: (dx: number) => void;
  dragThreshold?: number;
}

export function useCharacterDrag({
  onDrag,
  onEnd,
  dragThreshold = 6,
}: UseCharacterDragProps) {
  const isPointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const pointerIdRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);

  const onPointerDown: PointerEventHandler<HTMLDivElement> = useCallback((e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    isPointerDownRef.current = true;
    isDraggingRef.current = false;
    suppressClickRef.current = false;
    startXRef.current = e.clientX;
    pointerIdRef.current = e.pointerId;
  }, []);

  const onPointerMove: PointerEventHandler<HTMLDivElement> = useCallback(
    (e) => {
      if (!isPointerDownRef.current) return;

      const dx = e.clientX - startXRef.current;

      if (!isDraggingRef.current) {
        if (Math.abs(dx) < dragThreshold) return;

        isDraggingRef.current = true;
        suppressClickRef.current = true;
        const target = e.currentTarget as HTMLElement;
        if (pointerIdRef.current !== null && !target.hasPointerCapture(pointerIdRef.current)) {
          target.setPointerCapture(pointerIdRef.current);
        }
      }

      onDrag(dx);
    },
    [dragThreshold, onDrag]
  );

  const finishGesture = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) => {
      if (!isPointerDownRef.current) return;

      const wasDragging = isDraggingRef.current;
      const dx = cancelled ? 0 : e.clientX - startXRef.current;

      isPointerDownRef.current = false;
      isDraggingRef.current = false;

      const target = e.currentTarget as HTMLElement;
      if (pointerIdRef.current !== null && target.hasPointerCapture(pointerIdRef.current)) {
        target.releasePointerCapture(pointerIdRef.current);
      }
      pointerIdRef.current = null;

      if (wasDragging) {
        onEnd(dx);
      }
    },
    [onEnd]
  );

  const onPointerUp: PointerEventHandler<HTMLDivElement> = useCallback(
    (e) => finishGesture(e, false),
    [finishGesture]
  );

  const onPointerCancel: PointerEventHandler<HTMLDivElement> = useCallback(
    (e) => finishGesture(e, true),
    [finishGesture]
  );

  const onClickCapture: MouseEventHandler<HTMLDivElement> = useCallback((e) => {
    if (suppressClickRef.current) {
      e.stopPropagation();
      e.preventDefault();
      suppressClickRef.current = false;
    }
  }, []);

  const bind = {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onClickCapture,
    style: {
      touchAction: 'none',
      userSelect: 'none',
      cursor: 'grab',
    } as CSSProperties,
  };

  return { bind };
}