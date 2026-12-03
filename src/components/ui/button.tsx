import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        'btn-modern inline-flex min-h-touch min-w-touch items-center justify-center gap-2 rounded-lg border px-4 py-2 font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}