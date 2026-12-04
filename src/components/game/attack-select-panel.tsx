import type { Question } from '../../types/question';
import { ATTACK_CHOICES_PER_TURN } from '../../lib/combat';

interface Props {
  questions: Question[];
  onSelect: (index: number) => void;
}

export function AttackSelectPanel({ questions, onSelect }: Props) {
  return (
    <div className="section-stack">
      <p className="section-subtitle">Elige una pregunta para atacar</p>
      <ul className="section-stack">
        {questions.slice(0, ATTACK_CHOICES_PER_TURN).map((q, i) => (
          <li key={q.id ?? i}>
            <button type="button" className="btn-modern mode-card__cta w-full text-left" onClick={() => onSelect(i)}>
              {q.prompt}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
