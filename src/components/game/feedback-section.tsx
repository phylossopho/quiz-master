import { Feedback } from './feedback';

interface Props {
  revealed: boolean;
  correct: boolean;
  explanation: string;
  isLast: boolean;
  onNext: () => void;
  allowContinue?: boolean;
  nextLabel?: string;
  waitingText?: string;
}

export function FeedbackSection({
  revealed, correct, explanation, isLast, onNext,
  allowContinue = true, nextLabel, waitingText
}: Props) {
  return (
    <section aria-label="Feedback" className="feedback-card">
      {revealed ? (
        <>
          <Feedback correct={correct} explanation={explanation} />
          {allowContinue ? (
            <button type="button" className="btn-modern btn-modern--primary no-drag mode-card__cta" onClick={onNext}>
              {nextLabel ?? (isLast ? 'Ver resultados' : 'Siguiente')}
            </button>
          ) : waitingText ? (
            <p className="section-subtitle">{waitingText}</p>
          ) : null}
        </>
      ) : (
        <p className="section-subtitle">
          Aquí aparecerá la explicación y el botón para continuar cuando respondas.
        </p>
      )}
    </section>
  );
}
