import { useGameStore } from '../../../store/gameStore';
import { cardThemeStyle, subjectTheme, MODE_THEMES } from '../../../lib/card-themes';
import { ClickableCard } from '../../ui/clickable-card';

export function TestSelectScreen() {
  const tests = useGameStore((s) => s.tests);
  const activeTestId = useGameStore((s) => s.activeTestId);
  const setActiveTest = useGameStore((s) => s.setActiveTest);
  const setScreen = useGameStore((s) => s.setScreen);

  const validTests = tests.filter((test) => test.questions.length > 0);

  const choose = (id: string | null) => {
    setActiveTest(id);
    setScreen('level');
  };

  return (
    <div className="section-stack">
      <div>
        <h1 className="section-title">Test</h1>
        <p className="section-subtitle">
          Elige el banco de preguntas para esta partida. Después podrás escoger el nivel.
        </p>
      </div>

      <div className="mode-grid">
        <ClickableCard
          className="mode-card"
          style={cardThemeStyle({ icon: '▤', a: '#64748b', b: '#6366f1' })}
          selected={activeTestId === null}
          onClick={() => choose(null)}
        >
          <span className="mode-card__icon" aria-hidden="true">
            {MODE_THEMES.library.iconSvg ? (
              <span dangerouslySetInnerHTML={{ __html: MODE_THEMES.library.iconSvg }} />
            ) : (
              '▤'
            )}
          </span>
          <div>
            <h2 className="mode-card__title">Banco general</h2>
            <p className="mode-card__text">
              Preguntas integradas del juego, sin un test importado.
            </p>
          </div>
          <span className="mode-card__hint">Elegir</span>
        </ClickableCard>

        {validTests.map((test) => {
          const invalid = Math.max(0, (test.drafts?.length ?? 0) - test.questions.length);
          return (
            <ClickableCard
              key={test.id}
              className="mode-card"
              style={cardThemeStyle(subjectTheme(test.subject))}
              selected={activeTestId === test.id}
              onClick={() => choose(test.id)}
            >
              <span className="mode-card__icon" aria-hidden="true">
                {subjectTheme(test.subject).iconSvg ? (
                  <span dangerouslySetInnerHTML={{ __html: subjectTheme(test.subject).iconSvg ?? '' }} />
                ) : (
                  subjectTheme(test.subject).icon
                )}
              </span>
              <div>
                <span className="test-card__subject">{test.subject}</span>
                <h2 className="mode-card__title">{test.title}</h2>
                <p className="mode-card__text">
                  {test.questions.length} pregunta{test.questions.length === 1 ? '' : 's'} válida
                  {test.questions.length === 1 ? '' : 's'}
                  {invalid > 0 ? ` · ${invalid} con errores` : ''}
                </p>
              </div>
              <span className="mode-card__hint">Elegir</span>
            </ClickableCard>
          );
        })}
      </div>

      {validTests.length === 0 && (
        <div className="section-card">
          <p className="section-subtitle">
            No hay tests importados con preguntas válidas. Puedes usar el banco general o importar
            un test desde la biblioteca.
          </p>
        </div>
      )}
    </div>
  );
}