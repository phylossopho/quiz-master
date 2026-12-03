import { memo, useMemo } from 'react';
import type { ClassId } from '../../types/player';
import type { SpriteState } from '../../lib/assets';
import { background, backSprite, frontSprite } from '../../lib/assets';
import { stateAnimation } from '../../lib/animation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useSettings } from '../../hooks/useSettings';
import { HpBar } from './hp-bar';
import { Sprite } from './sprite';

interface Props {
  playerAvatar: ClassId;
  enemyAvatar: ClassId;
  playerState: SpriteState;
  enemyState: SpriteState;
  backgroundIndex: number;
  playerHp: number;
  enemyHp: number;
  playerName: string;
  enemyName: string;
}

export const BattleStage = memo(function BattleStage({
  playerAvatar,
  enemyAvatar,
  playerState,
  enemyState,
  backgroundIndex,
  playerHp,
  enemyHp,
  playerName,
  enemyName
}: Props) {
  const reduced = useReducedMotion();
  const { settings } = useSettings();
  const animate = settings.animations && !reduced;
  const bgOpacity = settings.backgroundOpacity ?? 1;

  const playerAnimation = useMemo(
    () => (animate ? stateAnimation(playerState, 'left') : undefined),
    [animate, playerState]
  );
  const enemyAnimation = useMemo(
    () => (animate ? stateAnimation(enemyState, 'right') : undefined),
    [animate, enemyState]
  );

  return (
    <section
      data-lay="battle"
      aria-label="Zona de combate"
      className="battle-stage"
    >
      <img
        data-lay="background"
        src={background(backgroundIndex)}
        alt=""
        loading="eager"
        decoding="async"
        className="battle-stage__bg"
        style={{ opacity: bgOpacity }}
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
      <div className="battle-stage__shade" />

      <Sprite
        id="player"
        src={backSprite(playerAvatar, playerState)}
        alt="Tu personaje"
        left="25%"
        top="72%"
        animation={playerAnimation}
      />
      <Sprite
        id="enemy"
        src={frontSprite(enemyAvatar, enemyState)}
        alt="Enemigo"
        left="75%"
        top="72%"
        animation={enemyAnimation}
      />

      <div
        data-lay="hud"
        className="battle-hud pointer-events-none"
      >
        <div data-lay="hud-player" className="battle-hud-card pointer-events-auto">
          <HpBar value={playerHp} side="left" label={playerName} />
        </div>
        <div data-lay="hud-enemy" className="battle-hud-card pointer-events-auto">
          <HpBar value={enemyHp} side="right" label={enemyName} />
        </div>
      </div>
    </section>
  );
});