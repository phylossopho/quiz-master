import type { Room } from '../../types/room';
import { useGameStore } from '../../store/gameStore';
import { PlayerList } from './player-list';

interface Props {
  room: Room;
  playerId: string | null;
  onStart: () => void;
  onLeave: () => void;
  onSelectTest: (test: import('../../types/question').TestSet) => void;
}

export function Lobby({ room, playerId, onStart, onLeave, onSelectTest }: Props) {
  const isHost = playerId === room.hostId;
  const canStart = isHost && room.players.length >= 2;
  const tests = useGameStore((s) => s.tests).filter((test) => test.questions.length > 0);
  const assignment = playerId ? room.assignments[playerId] : undefined;
  const allSelected = room.players.every((player) => room.assignments[player.id]);

  return (
    <div className="section-card section-stack">
      <div className="library-head">
        <div>
          <p className="section-subtitle">Código de sala</p>
          <p className="lobby-code">{room.code}</p>
        </div>
        <button type="button" className="btn-modern mode-card__cta" onClick={onLeave}>
          Salir
        </button>
      </div>

      <PlayerList players={room.players} highlightId={playerId} />

      <div className="section-stack">
        <span className="section-subtitle">
          Test que responderá tu rival
        </span>
        {tests.length === 0 ? (
          <p className="section-subtitle">
            No tienes tests importados. Crea uno en la biblioteca.
          </p>
        ) : (
          <select
            value={assignment?.id ?? ''}
            onChange={(event) => {
              const test = tests.find((item) => item.id === event.target.value);
              if (test) onSelectTest(test);
            }}
            className="input-modern min-h-touch border p-3"
            aria-label="Test para el rival"
          >
            <option value="">Selecciona un test…</option>
            {tests.map((test) => (
              <option key={test.id} value={test.id}>
                {test.title} · {test.subject}
              </option>
            ))}
          </select>
        )}
      </div>

      <button
        type="button"
        className="btn-modern btn-modern--primary mode-card__cta"
        onClick={onStart}
        disabled={!canStart || !allSelected}
      >
        {isHost ? 'Iniciar batalla' : 'Esperando al host…'}
      </button>
      {isHost && room.players.length < 2 && (
        <p className="section-subtitle">Se necesitan al menos 2 jugadores.</p>
      )}
      {isHost && room.players.length >= 2 && !allSelected && (
        <p className="section-subtitle">Ambos jugadores deben elegir un test.</p>
      )}
    </div>
  );
}