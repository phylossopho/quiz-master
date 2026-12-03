import { motion } from 'framer-motion';
import type { Question } from '../../types/question';

interface Props {
  questions: Question[];
  onSelect: (index: number) => void;
  disabled?: boolean;
}

export function QuestionSelectPanel({ questions, onSelect, disabled }: Props) {
  return (
    <div className="question-select-panel" data-no-swipe>
      <p className="question-select-panel__hint">
        Elige una pregunta para tu rival
      </p>
      <div className="question-select-panel__grid">
        {questions.map((q, i) => (
          <motion.button
            key={i}
            className="question-select-card"
            onClick={() => !disabled && onSelect(i)}
            disabled={disabled}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <span className="question-select-card__number">{i + 1}</span>
            <span className="question-select-card__text">{q.prompt}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}