import type { ClassId, Player } from '../../types/player';
import { resultSprite } from '../../lib/assets';
import { PlayerList } from './player-list';

interface Props {
  players: Player[];
  playerId?: string | null;
  avatar: ClassId;
  outcome: 'victory' | 'defeat';
  onRestart: () => void;
  onMenu: () => void;
}

export function Results({ players, playerId, avatar, outcome, onRestart, onMenu }: Props) {
  return (
    <section className="results-card">
      <img
        src={resultSprite(avatar, outcome === 'victory' ? 'victoria' : 'derrota')}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="results-card__bg"
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
      <div className="results-card__shade" />
      <div className="results-card__body">
        <h1 className="results-card__title">
          {outcome === 'victory' ? '🏆 ¡Victoria!' : '💀 Derrota'}
        </h1>
        <PlayerList players={players} highlightId={playerId} />
        <div className="results-card__actions">
          <button type="button" className="btn-modern btn-modern--primary mode-card__cta" onClick={onRestart}>
            Revancha
          </button>
          <button type="button" className="btn-modern mode-card__cta" onClick={onMenu}>
            Volver al menú
          </button>
        </div>
      </div>
    </section>
  );
}