import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('card-modern rounded-xl border p-5 text-fg', className)}
      {...props}
    />
  );
}