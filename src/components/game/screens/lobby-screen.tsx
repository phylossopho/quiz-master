import { useState } from 'react';
import type { Room } from '../../../types/room';
import type { ClassId } from '../../../types/player';
import type { TestSet } from '../../../types/question';
import { CharacterStack } from '../character-stack';
import { Lobby } from '../lobby';

interface Props {
  room: Room | null;
  playerId: string | null;
  avatar: ClassId;
  onAvatar: (id: ClassId) => void;
  onCreate: (name: string, avatar: ClassId) => void;
  onJoin: (code: string, name: string, avatar: ClassId) => void;
  onStart: () => void;
  onLeave: () => void;
  onSelectTest: (test: TestSet) => void;
}

export function LobbyScreen({
  room, playerId, avatar, onAvatar, onCreate, onJoin, onStart, onLeave, onSelectTest
}: Props) {
  const [name, setName] = useState('Jugador');
  const [code, setCode] = useState('');

  if (room) {
    return (
      <Lobby
        room={room}
        playerId={playerId}
        onStart={onStart}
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

      <label className="section-stack">
        <span className="section-subtitle">Nombre</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="input-modern min-h-touch border p-3"
        />
      </label>

      <div className="section-stack">
        <span className="section-subtitle">Personaje</span>
        <CharacterStack value={avatar} onChange={onAvatar} />
      </div>

      <button type="button" className="btn-modern mode-card__cta" onClick={() => onCreate(name, avatar)}>
        Crear partida
      </button>

      <div className="section-stack">
        <label className="section-stack">
          <span className="section-subtitle">Código de sala</span>
          <input
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            maxLength={4}
            className="input-modern min-h-touch border p-3 font-mono tracking-widest"
          />
        </label>
        <button type="button" className="btn-modern mode-card__cta" onClick={() => onJoin(code, name, avatar)}>
          Unirse
        </button>
      </div>
    </div>
  );
}