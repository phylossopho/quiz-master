import type { Player } from '../../types/player';
import { portrait } from '../../lib/assets';

interface Props {
  players: Player[];
  highlightId?: string | null;
}

export function PlayerList({ players, highlightId }: Props) {
  return (
    <ul className="flex flex-col gap-2">
      {players.map((player) => (
        <li
          key={player.id}
          className={
            'flex items-center gap-3 rounded-lg border border-border p-2' +
            (player.id === highlightId ? ' ring-2 ring-accent' : '')
          }
        >
          <img
            src={portrait(player.avatar)}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-md object-cover"
            onError={(event) => {
              event.currentTarget.src = portrait('incognito');
            }}
          />
          <span className="flex-1 font-medium">{player.name}</span>
          <span className="shrink-0 font-mono text-sm text-muted-fg">{player.hp} HP</span>
        </li>
      ))}
    </ul>
  );
}