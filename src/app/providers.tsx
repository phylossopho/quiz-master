import type { ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Providers({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <div data-reduce-motion={reduced ? 'true' : 'false'} className="contents">
      {children}
    </div>
  );
}