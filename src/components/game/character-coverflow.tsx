import type { ClassId } from '../../types/player';
import { CLASSES } from '../../types/player';
import { portrait } from '../../lib/assets';
import { classTheme } from '../../lib/card-themes';
import { cn } from '../../lib/cn';
import { motion, useReducedMotion } from 'framer-motion';
import { useCharacterDrag } from '../../hooks/layout/useCharacterDrag';
import { useRef, useState } from 'react';

interface Props {
  value: ClassId;
  onChange: (id: ClassId) => void;
  onCenterClick?: (id: ClassId) => void;
}

const MAX_SIDE_CARDS = 3; // Máximo 3 cartas a cada lado para evitar amontonamiento
const DRAG_STEP_PX = 135;
const DRAG_THRESHOLD_PX = 55;
const ROTATION_Y_ANGLE = 45;

function getThemeVars(themeId: ClassId): Record<string, string> {
  const theme = classTheme(themeId);
  const a = theme.a;
  const b = theme.b;
  return {
    '--theme-a': a,
    '--theme-b': b,
    '--theme-border': a,
    '--theme-dark-1': `color-mix(in srgb, ${a} 45%, #0f172a)`,
    '--theme-dark-2': `color-mix(in srgb, ${b} 45%, #0f172a)`,
    '--theme-light-1': `color-mix(in srgb, ${a} 18%, #0f172a)`,
    '--theme-light-2': `color-mix(in srgb, ${b} 18%, #0f172a)`,
    '--card-icon': theme.iconSvg
      ? `url('data:image/svg+xml;utf8,${encodeURIComponent(theme.iconSvg)}')`
      : theme.icon,
    '--card-icon-opacity': String(theme.iconOpacity ?? 0.17),
    '--card-icon-size': theme.iconSize ?? '9rem',
  };
}

// Calcula la posición X dando más espacio alrededor de la carta central para facilitar el clic
function computeCardX(visualOffset: number): number {
  const sign = Math.sign(visualOffset);
  const abs = Math.abs(visualOffset);
  if (abs <= 1) {
    return sign * abs * 125;
  }
  return sign * (125 + (abs - 1) * 68);
}

export function CharacterCoverFlow({ value, onChange, onCenterClick }: Props) {
  const reduced = useReducedMotion();
  const rawIndex = CLASSES.findIndex((c) => c.id === value);
  const selectedIndex = rawIndex >= 0 ? rawIndex : 0;
  const total = CLASSES.length;

  const baseIndexRef = useRef(selectedIndex);
  baseIndexRef.current = selectedIndex;

  const [dragOffset, setDragOffset] = useState(0);

  const goTo = (index: number) => {
    const next = ((index % total) + total) % total;
    baseIndexRef.current = next;
    onChange(CLASSES[next].id);
  };

  const { bind: dragBind } = useCharacterDrag({
    onDrag: (dx) => {
      const damped = dx * 0.75;
      const clamped = Math.max(-DRAG_STEP_PX * 1.2, Math.min(DRAG_STEP_PX * 1.2, damped));
      setDragOffset(clamped / DRAG_STEP_PX);
    },
    onEnd: (dx) => {
      setDragOffset(0);
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;

      const steps = Math.max(-2, Math.min(2, Math.round(dx / DRAG_STEP_PX) || Math.sign(dx)));
      if (steps !== 0) {
        goTo(baseIndexRef.current - steps);
      }
    },
  });

  if (total === 0) return null;

  const sideCount = Math.min(MAX_SIDE_CARDS, Math.floor((total - 1) / 2));
  const positions: { index: number; offset: number }[] = [];

  for (let offset = -sideCount; offset <= sideCount; offset++) {
    positions.push({
      index: (selectedIndex + offset + total) % total,
      offset,
    });
  }

  // Renderizar de afuera hacia adentro para que las cartas más cercanas al centro queden encima
  positions.sort((a, b) => Math.abs(b.offset) - Math.abs(a.offset));

  return (
    <div className="character-coverflow" data-no-swipe>
      <button
        type="button"
        className="coverflow__nav coverflow__nav--prev"
        onClick={() => goTo(selectedIndex - 1)}
        aria-label="Personaje anterior"
      >
        <span className="sr-only">Personaje anterior</span>
        &#8249;
      </button>

      <div
        className="coverflow__stage"
        {...dragBind}
        style={{
          ...dragBind.style,
          position: 'relative',
          flex: '1 1 auto',
          minWidth: 0,
          perspective: '1000px',
        }}
      >
        {positions.map(({ index, offset }) => {
          const character = CLASSES[index];
          const visualOffset = offset + dragOffset;
          const absVisualOffset = Math.abs(visualOffset);
          const isCenter = absVisualOffset < 0.15;

          const x = computeCardX(visualOffset);
          const rotateY = Math.max(
            -ROTATION_Y_ANGLE,
            Math.min(ROTATION_Y_ANGLE, -visualOffset * 38)
          );
          const scale = isCenter
            ? 1.04
            : Math.max(0.64, 0.84 - Math.max(0, absVisualOffset - 1) * 0.09);

          // Opacidad sólida en el centro y degradada suavemente en las laterales
          const opacity = isCenter
            ? 1
            : Math.max(0.45, 0.88 - (absVisualOffset - 1) * 0.2);

          const zIndex = 20 - Math.round(absVisualOffset * 3);

          return (
            <motion.div
              key={character.id}
              className={cn(
                'coverflow__card',
                isCenter && 'coverflow__card--center'
              )}
              style={{
                ...getThemeVars(character.id),
                position: 'absolute',
                left: '50%',
                top: '54%',
                margin: 0,
                zIndex,
                backgroundColor: '#0f172a',
                transformOrigin: 'center center',
                pointerEvents: 'auto',
                cursor: 'pointer',
              } as React.CSSProperties}
              animate={
                reduced
                  ? {
                      x: `calc(-50% + ${x}px)`,
                      y: '-50%',
                      scale,
                      opacity,
                    }
                  : {
                      x: `calc(-50% + ${x}px)`,
                      y: '-50%',
                      rotateY,
                      scale,
                      opacity,
                    }
              }
              initial={false}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 27,
                mass: 0.95,
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (isCenter && onCenterClick) {
                  onCenterClick(character.id);
                } else {
                  goTo(index);
                }
              }}
              aria-pressed={isCenter}
              data-id={character.id}
              draggable={false}
            >
              <img
                src={portrait(character.id)}
                alt={character.name}
                className="coverflow__image"
                aria-hidden="true"
                draggable={false}
                style={{ pointerEvents: 'none' }}
              />
            </motion.div>
          );
        })}
      </div>

      <button
        type="button"
        className="coverflow__nav coverflow__nav--next"
        onClick={() => goTo(selectedIndex + 1)}
        aria-label="Personaje siguiente"
      >
        <span className="sr-only">Personaje siguiente</span>
        &#8250;
      </button>
    </div>
  );
}