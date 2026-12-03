import type { Level } from '../../types/question';
import { useGameStore } from '../../store/gameStore';
import { LEVEL_OPTIONS } from '../../lib/levels';
import { cardThemeStyle, levelTheme } from '../../lib/card-themes';
import { ClickableCard } from '../ui/clickable-card';

interface Props {
  onSelect: (level: Level | null) => void;
}

export function LevelSelect({ onSelect }: Props) {
  const tests = useGameStore((s) => s.tests);
  const activeTestId = useGameStore((s) => s.activeTestId);
  const setActiveTest = useGameStore((s) => s.setActiveTest);
  const active = tests.find((test) => test.id === activeTestId);
  const activeInvalid = active
    ? Math.max(0, (active.drafts?.length ?? 0) - active.questions.length)
    : 0;

  return (
    <div className="section-stack">
      <div>
        <h1 className="section-title">Nivel</h1>
        <p className="section-subtitle">
          Se eligen las preguntas por dificultad. Todas mezcla los tres bloques.
        </p>
        {active && (
          <p className="section-subtitle">
            Test activo: <strong>{active.title}</strong> · {active.subject}
            <button
              type="button"
              className="btn-modern level-card__clear"
              onClick={() => setActiveTest(null)}
            >
              Quitar test
            </button>
          </p>
        )}
        {active && (activeInvalid > 0 || (active.warnings?.length ?? 0) > 0) && (
          <p role="status" className="field-message field-message--warning">
            Este test tiene {activeInvalid} pregunta(s) con errores. Solo se usarán las válidas.
          </p>
        )}
      </div>
      <div className="level-grid">
        {LEVEL_OPTIONS.map((level) => (
          <ClickableCard
            key={level.title}
            className="level-card card--dot"
            style={cardThemeStyle(levelTheme(level.id))}
            onClick={() => onSelect(level.id)}
          >
            <span className="level-card__icon" aria-hidden="true">
              {levelTheme(level.id).iconSvg ? (
                <span dangerouslySetInnerHTML={{ __html: levelTheme(level.id).iconSvg ?? '' }} />
              ) : (
                levelTheme(level.id).icon
              )}
            </span>
            <div>
              <span className="level-card__name">{level.title}</span>
              <p className="level-card__text">{level.description}</p>
            </div>
            <span className="level-card__hint">Jugar</span>
          </ClickableCard>
        ))}
      </div>
    </div>
  );
}