import { Feedback } from './feedback';

interface Props {
  revealed: boolean;
  correct: boolean;
  explanation: string;
  isLast: boolean;
  onNext: () => void;
}

export function FeedbackSection({ revealed, correct, explanation, isLast, onNext }: Props) {
  return (
    <section aria-label="Feedback" className="feedback-card">
      {revealed ? (
        <>
          <Feedback correct={correct} explanation={explanation} />
          <button type="button" className="btn-modern btn-modern--primary no-drag mode-card__cta" onClick={onNext}>
            {isLast ? 'Ver resultados' : 'Siguiente'}
          </button>
        </>
      ) : (
        <p className="section-subtitle">
          Aquí aparecerá la explicación y el botón para continuar cuando respondas.
        </p>
      )}
    </section>
  );
}