import type { Variants } from 'framer-motion';
import type { TransitionType } from './types';

const SPRING = { type: 'spring' as const, stiffness: 280, damping: 25 };
const EASE_IOS = [0.4, 0, 0.2, 1] as const;

export function getVariants(type: TransitionType, reduced: boolean): Variants {
  if (reduced || type === 'none') {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0 } },
      exit: { opacity: 0, transition: { duration: 0 } },
    };
  }

  switch (type) {
    case 'slide':
      return {
        initial: { x: '100%', opacity: 0 },
        animate: { x: 0, opacity: 1, transition: SPRING },
        exit: { x: '-30%', opacity: 0, transition: { duration: 0.2, ease: EASE_IOS } },
      };
    case 'modal':
      return {
        initial: { y: '100%', opacity: 0 },
        animate: { y: 0, opacity: 1, transition: SPRING },
        exit: { y: '100%', opacity: 0, transition: { duration: 0.2, ease: EASE_IOS } },
      };
    case 'fullscreen':
      return {
        initial: { y: '100%', opacity: 0 },
        animate: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 220, damping: 28 } },
        exit: { y: '100%', opacity: 0, transition: { duration: 0.25, ease: EASE_IOS } },
      };
    case 'crossfade':
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.28, ease: EASE_IOS } },
        exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_IOS } },
      };
    default:
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0 } },
        exit: { opacity: 0, transition: { duration: 0 } },
      };
  }
}

export function getBackVariants(type: TransitionType, reduced: boolean): Variants {
  if (reduced || type === 'none') {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0 } },
      exit: { opacity: 0, transition: { duration: 0 } },
    };
  }

  switch (type) {
    case 'slide':
      return {
        initial: { x: '-30%', opacity: 0 },
        animate: { x: 0, opacity: 1, transition: SPRING },
        exit: { x: '100%', opacity: 0, transition: { duration: 0.2, ease: EASE_IOS } },
      };
    case 'modal':
      return {
        initial: { y: '100%', opacity: 0 },
        animate: { y: 0, opacity: 1, transition: SPRING },
        exit: { y: '100%', opacity: 0, transition: { duration: 0.2, ease: EASE_IOS } },
      };
    case 'fullscreen':
      return {
        initial: { y: '100%', opacity: 0 },
        animate: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 220, damping: 28 } },
        exit: { y: '100%', opacity: 0, transition: { duration: 0.25, ease: EASE_IOS } },
      };
    case 'crossfade':
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.28, ease: EASE_IOS } },
        exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_IOS } },
      };
    default:
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0 } },
        exit: { opacity: 0, transition: { duration: 0 } },
      };
  }
}