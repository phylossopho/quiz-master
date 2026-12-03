import type { ClassId } from '../../types/player';
import { CLASSES } from '../../types/player';
import { portrait } from '../../lib/assets';
import { cardThemeStyle, classTheme } from '../../lib/card-themes';
import { cn } from '../../lib/cn';
import { motion } from 'framer-motion';

interface Props {
  value: ClassId;
  onChange: (id: ClassId) => void;
}

const FAN_X = 38;
const FAN_Y = 16;
const FAN_ROTATE = 4;

export function CharacterStack({ value, onChange }: Props) {
  const selectedIndex = CLASSES.findIndex((c) => c.id === value);
  const total = CLASSES.length;

  const goTo = (index: number) => {
    const next = ((index % total) + total) % total;
    onChange(CLASSES[next].id);
  };

  // Generar posiciones del abanico centradas en el seleccionado (d=0).
  const slots: { index: number; d: number }[] = [{ index: selectedIndex, d: 0 }];

  const rightCount = Math.ceil((total - 1) / 2);
  const leftCount = Math.floor((total - 1) / 2);

  for (let i = 1; i <= rightCount; i++) {
    slots.push({ index: (selectedIndex + i) % total, d: i });
  }
  for (let i = 1; i <= leftCount; i++) {
    slots.push({ index: ((selectedIndex - i) % total + total) % total, d: -i });
  }

  slots.sort((a, b) => Math.abs(b.d) - Math.abs(a.d));

  return (
    <div className="character-stack" data-no-swipe>
      <button
        type="button"
        className="character-stack__nav character-stack__nav--prev"
        onClick={() => goTo(selectedIndex - 1)}
        aria-label="Personaje anterior"
      >
        <span className="sr-only">Personaje anterior</span>
        &#8249;
      </button>

      <div className="character-stack__track">
        {slots.map(({ index, d }) => {
          const character = CLASSES[index];
          const isSelected = d === 0;
          const abs = Math.abs(d);
          const scale = isSelected ? 1 : Math.max(0.8, 1 - abs * 0.04);
          const opacity = isSelected ? 1 : Math.max(0.85, 1 - abs * 0.04);
          const zIndex = isSelected ? total : total - abs;

          return (
            <motion.button
              key={character.id}
              type="button"
              className={cn(
                'character-stack__card',
                isSelected && 'character-stack__card--selected'
              )}
              style={{
                ...cardThemeStyle(classTheme(character.id)),
                zIndex,
                transform: `translate(-50%, -50%) translate(${d * FAN_X}px, ${-abs * FAN_Y}px) scale(${scale}) rotate(${d * FAN_ROTATE}deg)`,
                opacity,
              } as any}
              animate={isSelected ? {} : { opacity: 1 }}
              initial={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              onClick={() => goTo(index)}
              aria-pressed={isSelected}
              data-id={character.id}
              draggable={false}
            >
              <div className="character-stack__card__face">
                <img
                  src={portrait(character.id)}
                  alt={character.name}
                  className="character-stack__portrait"
                  aria-hidden="true"
                  draggable={false}
                />
                <span className="character-stack__name">{character.name}</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        className="character-stack__nav character-stack__nav--next"
        onClick={() => goTo(selectedIndex + 1)}
        aria-label="Personaje siguiente"
      >
        <span className="sr-only">Personaje siguiente</span>
        &#8250;
      </button>
    </div>
  );
}
