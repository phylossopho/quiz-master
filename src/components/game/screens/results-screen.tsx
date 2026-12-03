import type { ClassId, Player } from '../../../types/player';
import { Results } from '../results';

interface Props {
  players: Player[];
  playerId?: string | null;
  avatar: ClassId;
  outcome: 'victory' | 'defeat';
  onRestart: () => void;
  onMenu: () => void;
}

export function ResultsScreen({ players, playerId, avatar, outcome, onRestart, onMenu }: Props) {
  return (
    <Results
      players={players}
      playerId={playerId}
      avatar={avatar}
      outcome={outcome}
      onRestart={onRestart}
      onMenu={onMenu}
    />
  );
}