import type { Question } from '../../types/question';
import { useSettings } from '../../hooks/useSettings';
import { OptionButton } from './option-button';

interface Props {
  question: Question;
  options: string[];
  selected: string | null;
  revealed: boolean;
  onSelect: (option: string) => void;
}

export function AnswersSection({ question, options, selected, revealed, onSelect }: Props) {
  const { settings } = useSettings();

  return (
    <section aria-label="Respuestas" className="answers-card">
      <div
        className={
          settings.answerLayout === 'grid'
            ? 'answers-grid answers-grid--grid'
            : settings.answerLayout === 'flex'
              ? 'answers-grid answers-grid--flex'
              : 'answers-grid'
        }
      >
        {options.map((option, index) => (
          <OptionButton
            key={option}
            index={index}
            label={option}
            selected={selected === option}
            correct={option === question.correct}
            revealed={revealed}
            disabled={revealed}
            onClick={() => onSelect(option)}
          />
        ))}
      </div>
    </section>
  );
}