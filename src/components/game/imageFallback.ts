import type { SyntheticEvent } from 'react';
import { portrait } from '../../lib/assets';

export function handleSpriteError(event: SyntheticEvent<HTMLImageElement>): void {
  const image = event.currentTarget;
  if (image.dataset.fallback === '1') return;
  image.dataset.fallback = '1';
  image.src = portrait('incognito');
}