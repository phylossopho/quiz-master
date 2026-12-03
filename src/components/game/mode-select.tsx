import type { GameMode } from '../../types/game';
import { ClickableCard } from '../ui/clickable-card';
import { MODE_THEMES, cardThemeStyle } from '../../lib/card-themes';

interface Props {
  onSelect: (mode: GameMode) => void;
  onLibrary: () => void;
}

const modes: Array<{ id: GameMode; title: string; text: string; icon: string; iconSvg?: string }> = [
  {
    id: 'practice',
    title: 'Práctica libre',
    text: 'Sin tiempo. Elige nivel y revisa explicaciones.',
    icon: '◎',
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/></svg>'
  },
  {
    id: 'multi',
    title: 'Multijugador',
    text: 'Crea o únete a una sala con código.',
    icon: '⚔',
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>'
  }
];

export function ModeSelect({ onSelect, onLibrary }: Props) {
  return (
    <div className="section-stack">
      <div>
        <h1 className="section-title">Elige cómo jugar</h1>
        <p className="section-subtitle">Dos formas de aprender. Una misma batalla.</p>
      </div>
      <div className="mode-grid">
        {modes.map((mode) => (
          <ClickableCard
            key={mode.id}
            className="mode-card"
            style={cardThemeStyle(MODE_THEMES[mode.id])}
            onClick={() => onSelect(mode.id)}
          >
            <span className="mode-card__icon" aria-hidden="true">
              {mode.iconSvg ? (
                <span dangerouslySetInnerHTML={{ __html: mode.iconSvg }} />
              ) : (
                mode.icon
              )}
            </span>
            <div>
              <h2 className="mode-card__title">{mode.title}</h2>
              <p className="mode-card__text">{mode.text}</p>
            </div>
            <span className="mode-card__hint">Entrar</span>
          </ClickableCard>
        ))}
        <ClickableCard
          className="mode-card"
          style={cardThemeStyle(MODE_THEMES.library)}
          onClick={onLibrary}
        >
          <span className="mode-card__icon" aria-hidden="true">
            {MODE_THEMES.library.iconSvg ? (
              <span dangerouslySetInnerHTML={{ __html: MODE_THEMES.library.iconSvg }} />
            ) : (
              '▤'
            )}
          </span>
          <div>
            <h2 className="mode-card__title">Biblioteca de tests</h2>
            <p className="mode-card__text">
              Importa tus tests y repasa por materia y nivel.
            </p>
          </div>
          <span className="mode-card__hint">Abrir</span>
        </ClickableCard>
      </div>
    </div>
  );
}