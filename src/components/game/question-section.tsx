import { motion } from 'framer-motion';
import type { Question } from '../../types/question';
import type { BattleElementId } from '../../types/layout';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useSettings } from '../../hooks/useSettings';

interface Props {
  question: Question;
  layoutId?: BattleElementId;
}

export function QuestionSection({ question, layoutId = 'question' }: Props) {
  const reduced = useReducedMotion();
  const { settings } = useSettings();
  const animate = settings.animations && !reduced;

  return (
    <section data-lay={layoutId} aria-label="Pregunta" className="question-card">
      <p className="question-card__prompt">El enemigo pregunta</p>
      <motion.div
        key={question.id}
        initial={animate ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: animate ? 0.28 : 0, ease: 'easeOut' }}
      >
        <h2
          className="question-card__text"
          style={{ fontSize: `${settings.questionSize}px` }}
        >
          {question.prompt}
        </h2>
      </motion.div>
    </section>
  );
}