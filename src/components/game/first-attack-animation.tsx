import { useEffect, useState } from 'react';
import './first-attack-animation.css';

const SHUFFLE_DURATION_MS = 1500;
const RESULT_HOLD_MS = 500;
const SHUFFLE_INTERVAL_MS = 80;

interface Props {
  playerNames: [string, string];
  firstAttackerName: string;
  onComplete: () => void;
}

export function FirstAttackAnimation({ playerNames, firstAttackerName, onComplete }: Props) {
  const [displayName, setDisplayName] = useState(
    () => playerNames[Math.floor(Math.random() * playerNames.length)] ?? firstAttackerName
  );
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);
  const [firstName, secondName] = playerNames;

  useEffect(() => {
    let resultHoldTimer = 0;
    const shuffleInterval = window.setInterval(() => {
      setDisplayName(Math.random() < 0.5 ? firstName : secondName);
    }, SHUFFLE_INTERVAL_MS);

    const resultTimer = window.setTimeout(() => {
      window.clearInterval(shuffleInterval);
      setDisplayName(firstAttackerName);
      setShowResult(true);
      resultHoldTimer = window.setTimeout(() => {
        setFinished(true);
        onComplete();
      }, RESULT_HOLD_MS);
    }, SHUFFLE_DURATION_MS);

    return () => {
      window.clearInterval(shuffleInterval);
      window.clearTimeout(resultTimer);
      window.clearTimeout(resultHoldTimer);
    };
  }, [firstAttackerName, firstName, onComplete, secondName]);

  if (finished) return null;

  return (
    <div
      className="first-attack-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Sorteo del primer ataque"
      data-testid="first-attack-animation"
      data-duration-ms={SHUFFLE_DURATION_MS + RESULT_HOLD_MS}
    >
      <div className={'first-attack-card' + (showResult ? ' first-attack-card--result' : '')}>
        <p className="first-attack-eyebrow">⚔ Sorteo del primer ataque ⚔</p>
        <p className="first-attack-caption" aria-live={showResult ? 'polite' : 'off'}>
          {showResult ? 'Empieza la batalla' : 'Barajando jugadores'}
        </p>
        <div className="first-attack-name" aria-hidden={!showResult}>
          {displayName}
        </div>
        {showResult && (
          <p className="first-attack-announcement" aria-live="polite">
            {firstAttackerName} realizará el primer ataque
          </p>
        )}
      </div>
    </div>
  );
}
