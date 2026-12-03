import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getVariants, getBackVariants } from '../../lib/navigation/variants';
import type { NavIntent } from '../../lib/navigation/types';

interface ScreenTransitionProps {
  intent: NavIntent;
  children: React.ReactNode;
}

export function ScreenTransition({ intent, children }: ScreenTransitionProps) {
  const reduced = useReducedMotion();
  const isBack = intent.direction === 'back';
  const variants = isBack
    ? getBackVariants(intent.transition, reduced)
    : getVariants(intent.transition, reduced);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={intent.screen}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{ width: '100%', height: '100%' }}
        aria-live="polite"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}