import { useState } from 'react';
import type { Room } from '../../../types/room';
import type { ClassId } from '../../../types/player';
import type { TestSet } from '../../../types/question';
import { CharacterCoverFlow } from '../character-coverflow';
import { Lobby } from '../lobby';

interface Props {
  room: Room | null;
  playerId: string | null;
  avatar: ClassId;
  onAvatar: (id: ClassId) => void;
  onCreate: (name: string, avatar: ClassId) => void;
  onJoin: (code: string, name: string, avatar: ClassId) => void;
  onStart: (questionCount: number) => void;
  onLeave: () => void;
  onSelectTest: (test: TestSet) => void;
}

export function LobbyScreen({
  room, playerId, avatar, onAvatar, onCreate, onJoin, onStart, onLeave, onSelectTest
}: Props) {
  const [name, setName] = useState('Jugador');
  const [code, setCode] = useState('');
  const [questionCount, setQuestionCount] = useState(15);

  if (room) {
    return (
      <Lobby
        room={room}
        playerId={playerId}
        onStart={() => onStart(questionCount)}
        onLeave={onLeave}
        onSelectTest={onSelectTest}
      />
    );
  }

  return (
    <div className="section-card section-stack">
      <div>
        <h1 className="section-title">Multijugador</h1>
        <p className="section-subtitle">Crea una sala o entra con un código.</p>
      </div>

      <label className="flex flex-col gap-1.5" htmlFor="player-name">
        <span className="section-subtitle">Nombre</span>
        <input
          id="player-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="input-modern min-h-touch border p-3"
        />
      </label>

      <div className="flex flex-col gap-1.5">
        <span className="section-subtitle">Personaje</span>
        <CharacterCoverFlow value={avatar} onChange={onAvatar} />
      </div>

      <div className="multiplayer-actions">
        <section className="multiplayer-action-card" aria-labelledby="create-room-title">
          <h2 id="create-room-title" className="multiplayer-action-card__title">Crear una sala</h2>
          <label className="multiplayer-action-card__field" htmlFor="question-count">
            <span>Número de preguntas</span>
            <input
              id="question-count"
              type="number"
              min={15}
              max={30}
              value={questionCount}
              onChange={(event) => setQuestionCount(Math.max(15, Math.min(30, Number(event.target.value) || 15)))}
              className="input-modern min-h-touch w-full border p-3"
            />
          </label>
          <button type="button" className="btn-modern btn-modern--primary w-full" onClick={() => onCreate(name, avatar)}>
            Crear partida
          </button>
        </section>

        <section className="multiplayer-action-card" aria-labelledby="join-room-title">
          <h2 id="join-room-title" className="multiplayer-action-card__title">Unirse a una sala</h2>
          <label className="multiplayer-action-card__field" htmlFor="room-code">
            <span>Código de sala</span>
            <input
              id="room-code"
              value={code}
              onChange={(event) => setCode(event.target.value.toUpperCase())}
              maxLength={4}
              autoCapitalize="characters"
              className="input-modern min-h-touch w-full border p-3 text-center font-mono tracking-widest"
            />
          </label>
          <button type="button" className="btn-modern w-full" onClick={() => onJoin(code, name, avatar)}>
            Unirse
          </button>
        </section>
      </div>
    </div>
  );
}
