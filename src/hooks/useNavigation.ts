import { useRef, useState } from 'react';
import type { Screen } from '../types/game';
import { getTransitionType } from '../lib/navigation/rules';
import type { NavIntent } from '../lib/navigation/types';

export function useNavigation(screen: Screen) {
  const stackRef = useRef<Screen[]>([screen]);
  const [intent, setIntent] = useState<NavIntent>({
    screen,
    direction: 'forward',
    transition: getTransitionType(screen, 'forward'),
  });

  const prevScreen = stackRef.current[stackRef.current.length - 1];

  if (screen !== prevScreen) {
    // Determine direction: if going back to previous in stack
    const isBack =
      stackRef.current.length > 1 &&
      stackRef.current[stackRef.current.length - 2] === screen;

    const direction = isBack ? 'back' : 'forward';

    if (isBack) {
      stackRef.current.pop();
    } else {
      stackRef.current.push(screen);
    }

    setIntent({
      screen,
      direction,
      transition: getTransitionType(screen, direction),
    });
  }

  return intent;
}