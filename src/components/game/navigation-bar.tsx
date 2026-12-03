interface Props {
  onBack: () => void;
  onNext?: () => void;
  onExit: () => void;
  showNext?: boolean;
  showExit?: boolean;
}

export function NavigationBar({ onBack, onNext, onExit, showNext, showExit }: Props) {
  return (
    <nav className="navigation-bar" aria-label="Controles de navegación">
      <button
        type="button"
        className="btn-modern navigation-bar__button"
        onClick={onBack}
        aria-keyshortcuts="Escape"
      >
        Atrás
      </button>
      {showNext && onNext && (
        <button
          type="button"
          className="btn-modern btn-modern--primary navigation-bar__button"
          onClick={onNext}
          aria-keyshortcuts="Enter Space"
        >
          Continuar
        </button>
      )}
      {showExit && (
        <button
          type="button"
          className="btn-modern navigation-bar__button navigation-bar__button--danger"
          onClick={onExit}
        >
          Salir
        </button>
      )}
    </nav>
  );
}