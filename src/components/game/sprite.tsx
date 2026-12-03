import { memo } from 'react';
import { motion } from 'framer-motion';
import type { BattleElementId } from '../../types/layout';
import { spriteTransition, stateAnimation } from '../../lib/animation';
import { handleSpriteError } from './imageFallback';

interface Props {
  id: Extract<BattleElementId, 'player' | 'enemy'>;
  src: string;
  alt: string;
  left: string;
  top: string;
  animation: ReturnType<typeof stateAnimation> | undefined;
}

export const Sprite = memo(function Sprite({ id, src, alt, left, top, animation }: Props) {
  return (
    <div
      data-lay={id}
      style={{ left, top }}
      className="absolute h-28 w-32 -translate-x-1/2 -translate-y-1/2 select-none sm:h-44 sm:w-48"
    >
      <motion.img
        key={`${id}-${animation ? 'anim' : 'idle'}`}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        draggable={false}
        className="h-full w-full object-contain drop-shadow-2xl"
        animate={animation}
        transition={spriteTransition}
        onError={handleSpriteError}
      />
    </div>
  );
});