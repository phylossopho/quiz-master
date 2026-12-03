import type { ClassId } from '../../types/player';
import { CLASSES } from '../../types/player';
import { portrait } from '../../lib/assets';
import { classTheme } from '../../lib/card-themes';
import { cn } from '../../lib/cn';
import { motion, useReducedMotion } from 'framer-motion';
import { useRef, useState, useCallback, useEffect } from 'react';

interface Props {
  value: ClassId;
  onChange: (id: ClassId) => void;
}

const CARD_WIDTH = 200;
const CARD_GAP = 24;
const cardStep = CARD_WIDTH + CARD_GAP;

function getThemeVars(themeId: ClassId): Record<string, string> {
  const theme = classTheme(themeId);
  return {
    '--theme-a': theme.a,
    '--theme-b': theme.b,
    '--card-icon': theme.iconSvg ? `url('data:image/svg+xml;utf8,${encodeURIComponent(theme.iconSvg)}')` : theme.icon,
    '--card-icon-opacity': String(theme.iconOpacity ?? 0.17),
    '--card-icon-size': theme.iconSize ?? '9rem',
  };
}

export function CharacterCarousel({ value, onChange }: Props) {
  const reduced = useReducedMotion();
  const total = CLASSES.length;
  const realIndex = CLASSES.findIndex((c) => c.id === value);

  // visualIndex tracks position in extended track: [lastClone, 0, 1, ..., 11, firstClone]
  // indices: 0=lastClone, 1=item0, ..., 12=item11, 13=firstClone
  const [visualIndex, setVisualIndex] = useState(realIndex + 1);
  const isJumpingRef = useRef(false);
  const realIndexRef = useRef(realIndex);

  useEffect(() => {
    realIndexRef.current = realIndex;
  }, [realIndex]);

  const goTo = useCallback(
    (targetRealIndex: number, direction: 'prev' | 'next') => {
      const normalizedIndex = ((targetRealIndex % total) + total) % total;
      onChange(CLASSES[normalizedIndex].id);

      const currentReal = realIndexRef.current;
      const targetVisualIndex = normalizedIndex + 1;
      let moveTo = targetVisualIndex;

      // Infinite loop: when wrapping, animate through clones
      if (direction === 'next' && normalizedIndex < currentReal) {
        // Going forward from last to first: animate to firstClone (index total+1)
        moveTo = total + 1;
      } else if (direction === 'prev' && normalizedIndex > currentReal) {
        // Going backward from first to last: animate to lastClone (index 0)
        moveTo = 0;
      }

      isJumpingRef.current = true;
      setVisualIndex(moveTo);

      // If landing on clone, instantly jump to real position after animation
      if (moveTo === 0 || moveTo === total + 1) {
        setTimeout(() => {
          isJumpingRef.current = false;
          setVisualIndex(targetVisualIndex);
        }, 400); // match spring duration
      } else {
        setTimeout(() => {
          isJumpingRef.current = false;
        }, 400);
      }
    },
    [total]
  );

  // Sync visualIndex when prop changes externally
  useEffect(() => {
    if (!isJumpingRef.current) {
      setVisualIndex(realIndex + 1);
    }
  }, [realIndex]);

  const cardCenterOffset = window.innerWidth / 2 - CARD_WIDTH / 2;
  const trackTranslateX = -(visualIndex * cardStep) + cardCenterOffset;

  return (
    <div className="character-carousel">
      <button
        type="button"
        className="character-carousel__nav character-carousel__nav--prev"
        onClick={() => goTo(realIndex - 1, 'prev')}
        aria-label="Personaje anterior"
      >
        <span className="sr-only">Personaje anterior</span>
        &#8249;
      </button>

      <div className="character-carousel__stage">
        <div className="character-carousel__track" style={{ transform: `translateX(${trackTranslateX}px)` }}>
          {/* Clone of LAST item at start (index 0) */}
          <motion.div
            key="clone-last"
            className={cn('character-carousel__card', 'character-carousel__card--clone')}
            style={{
              width: CARD_WIDTH,
              backgroundColor: '#ffffff',
              zIndex: -1,
              opacity: 0.6,
              ...getThemeVars(CLASSES[total - 1].id),
            }}
            animate={reduced ? {} : { opacity: 0.6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, duration: 0.4 }}
            aria-hidden="true"
            draggable={false}
          >
            <div className="character-carousel__card__face">
              <img
                src={portrait(CLASSES[total - 1].id)}
                alt={CLASSES[total - 1].name}
                className="character-carousel__portrait"
                aria-hidden="true"
                draggable={false}
              />
              <span className="character-carousel__name">{CLASSES[total - 1].name}</span>
            </div>
          </motion.div>

          {/* Real items (indices 1 to total) */}
          {CLASSES.map((character, index) => {
            const isSelected = index === realIndex;
            const isAdjacent = Math.abs(index - realIndex) === 1;

            return (
              <motion.div
                key={character.id}
                className={cn(
                  'character-carousel__card',
                  isSelected && 'character-carousel__card--selected',
                  isAdjacent && 'character-carousel__card--adjacent'
                )}
                style={{
                  width: CARD_WIDTH,
                  backgroundColor: '#ffffff',
                  zIndex: isSelected ? total + 10 : total - Math.abs(index - realIndex),
                  opacity: isSelected ? 1 : 0.6,
                  ...getThemeVars(character.id),
                }}
                animate={
                  reduced || isJumpingRef.current
                    ? {}
                    : {
                        opacity: isSelected ? 1 : 0.6,
                      }
                }
                transition={{ type: 'spring', stiffness: 300, damping: 25, duration: 0.4 }}
                aria-pressed={isSelected}
                data-id={character.id}
                draggable={false}
              >
                <div className="character-carousel__card__face">
                  <img
                    src={portrait(character.id)}
                    alt={character.name}
                    className="character-carousel__portrait"
                    aria-hidden="true"
                    draggable={false}
                  />
                  <span className="character-carousel__name">{character.name}</span>
                  {isSelected && (
                    <span className="character-carousel__badge">Seleccionado</span>
                  )}
                </div>
              </motion.div>
            );
          })}

          {/* Clone of FIRST item at end (index total+1) */}
          <motion.div
            key="clone-first"
            className={cn('character-carousel__card', 'character-carousel__card--clone')}
            style={{
              width: CARD_WIDTH,
              backgroundColor: '#ffffff',
              zIndex: -1,
              opacity: 0.6,
              ...getThemeVars(CLASSES[0].id),
            }}
            animate={reduced ? {} : { opacity: 0.6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, duration: 0.4 }}
            aria-hidden="true"
            draggable={false}
          >
            <div className="character-carousel__card__face">
              <img
                src={portrait(CLASSES[0].id)}
                alt={CLASSES[0].name}
                className="character-carousel__portrait"
                aria-hidden="true"
                draggable={false}
              />
              <span className="character-carousel__name">{CLASSES[0].name}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <button
        type="button"
        className="character-carousel__nav character-carousel__nav--next"
        onClick={() => goTo(realIndex + 1, 'next')}
        aria-label="Personaje siguiente"
      >
        <span className="sr-only">Personaje siguiente</span>
        &#8250;
      </button>
    </div>
  );
}