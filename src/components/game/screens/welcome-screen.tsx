import { motion } from 'framer-motion';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

interface Props {
  onEnter: () => void;
}

export function WelcomeScreen({ onEnter }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.section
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
      initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
      transition={reduced ? { duration: 0.15 } : { duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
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
      <p id="welcome-hint" className="welcome__hint arcade-blink">
        pulsa en cualquier parte para continuar
      </p>
    </motion.section>
  );
}