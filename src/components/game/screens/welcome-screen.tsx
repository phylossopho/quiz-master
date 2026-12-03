interface Props {
  onEnter: () => void;
}

export function WelcomeScreen({ onEnter }: Props) {
  return (
    <section
      className="welcome"
      aria-labelledby="welcome-hint"
      onClick={onEnter}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onEnter();
        }
      }}
    >
      <div className="welcome__glow" aria-hidden="true" />
      <div className="welcome__inner">
        <img
          className="welcome__image"
          src="/imagenes/quizmaster.webp"
          alt="Quiz Master"
          aria-hidden="true"
          loading="lazy"
        />
      </div>
      <p id="welcome-hint" className="welcome__hint">
        pulsa en cualquier parte para continuar
      </p>
    </section>
  );
}