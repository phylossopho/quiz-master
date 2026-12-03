interface Props {
  correct: boolean;
  explanation: string;
}

export function Feedback({ correct, explanation }: Props) {
  return (
    <div
      className={'feedback' + (correct ? ' feedback--correct' : '')}
      role="status"
      aria-live="assertive"
    >
      <p className="feedback__title">{correct ? '✅ ¡Correcto!' : '❌ Incorrecto'}</p>
      {explanation && <p className="feedback__text">{explanation}</p>}
    </div>
  );
}