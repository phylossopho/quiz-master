import type { HTMLAttributes, KeyboardEvent } from 'react';
import { cn } from '../../lib/cn';

interface Props extends HTMLAttributes<HTMLElement> {
  selected?: boolean;
}

export function ClickableCard({ className, selected, onClick, onKeyDown, ...props }: Props) {
  const activate = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.currentTarget.click();
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      className={cn('clickable-card', className)}
      onClick={onClick}
      onKeyDown={activate}
      {...props}
    />
  );
}