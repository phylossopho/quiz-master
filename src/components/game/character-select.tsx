import type { ClassId } from '../../types/player';
import { CLASSES } from '../../types/player';
import { portrait } from '../../lib/assets';
import { cardThemeStyle, classTheme } from '../../lib/card-themes';
import { cn } from '../../lib/cn';

interface Props {
  value: ClassId;
  onChange: (id: ClassId) => void;
}

export function CharacterSelect({ value, onChange }: Props) {
  return (
    <div className="section-stack">
      <div className="character-list">
        {CLASSES.map((character) => (
          <button
            key={character.id}
            type="button"
            onClick={() => onChange(character.id)}
            aria-pressed={value === character.id}
            data-id={character.id}
            style={cardThemeStyle(classTheme(character.id))}
            className={cn(
              'character-card',
              value === character.id && 'is-selected'
            )}
          >
            <img
              src={portrait(character.id)}
              alt={character.name}
              className="character-card__portrait"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
