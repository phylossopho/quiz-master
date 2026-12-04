import { useState } from 'react';
import type { Room } from '../../types/room';
import { useGameStore } from '../../store/gameStore';
import { portrait } from '../../lib/assets/portrait';
import { classTheme } from '../../lib/card-themes';
import { Modal } from '../ui/modal';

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
  const [testModal, setTestModal] = useState(false);

  const rival = room.players.find((p) => p.id !== playerId) ?? null;

  return (
    <div className="section-card section-stack">
      <div className="flex items-center justify-between">
        <button type="button" className="btn-modern mode-card__cta" onClick={onLeave}>
          Salir
        </button>
      </div>

      <div className="flex flex-col items-center justify-center" style={{ minHeight: '21vh' }}>
        <p className="section-subtitle">Código de sala</p>
        <p className="lobby-code" style={{ fontSize: '9rem', lineHeight: 1 }}>{room.code}</p>
      </div>

      <div className="grid grid-cols-2 gap-4" style={{ minHeight: '33vh' }}>
        <div className="coverflow__card lobby__card flex items-center justify-center" style={{ position: 'relative', minHeight: '33vh', '--theme-a': classTheme(room.players.find((p) => p.id === playerId)?.avatar ?? 'arquero').a, '--theme-b': classTheme(room.players.find((p) => p.id === playerId)?.avatar ?? 'arquero').b, '--theme-border': classTheme(room.players.find((p) => p.id === playerId)?.avatar ?? 'arquero').a, '--theme-dark-1': `color-mix(in srgb, ${classTheme(room.players.find((p) => p.id === playerId)?.avatar ?? 'arquero').a} 45%, #0f172a)`, '--theme-dark-2': `color-mix(in srgb, ${classTheme(room.players.find((p) => p.id === playerId)?.avatar ?? 'arquero').b} 45%, #0f172a)`, '--theme-light-1': `color-mix(in srgb, ${classTheme(room.players.find((p) => p.id === playerId)?.avatar ?? 'arquero').a} 18%, #0f172a)`, '--theme-light-2': `color-mix(in srgb, ${classTheme(room.players.find((p) => p.id === playerId)?.avatar ?? 'arquero').b} 18%, #0f172a)`, '--card-icon': 'none' } as any}>
          <img src={portrait(room.players.find((p) => p.id === playerId)?.avatar ?? 'incognito')} alt="Tu personaje" style={{ maxHeight: '30vh', objectFit: 'contain' }} />
        </div>
        <div className="coverflow__card lobby__card flex items-center justify-center" style={{ position: 'relative', minHeight: '33vh', '--theme-a': rival ? classTheme(rival.avatar).a : '#334155', '--theme-b': rival ? classTheme(rival.avatar).b : '#0f172a', '--theme-border': rival ? classTheme(rival.avatar).a : '#334155', '--theme-dark-1': rival ? `color-mix(in srgb, ${classTheme(rival.avatar).a} 45%, #0f172a)` : 'color-mix(in srgb, #334155 45%, #0f172a)', '--theme-dark-2': rival ? `color-mix(in srgb, ${classTheme(rival.avatar).b} 45%, #0f172a)` : 'color-mix(in srgb, #0f172a 45%, #0f172a)', '--theme-light-1': rival ? `color-mix(in srgb, ${classTheme(rival.avatar).a} 18%, #0f172a)` : 'color-mix(in srgb, #334155 18%, #0f172a)', '--theme-light-2': rival ? `color-mix(in srgb, ${classTheme(rival.avatar).b} 18%, #0f172a)` : 'color-mix(in srgb, #0f172a 18%, #0f172a)', '--card-icon': 'none' } as any}>
          <img src={rival ? portrait(rival.avatar) : '/imagenes/incognito.webp'} alt="Rival" style={{ maxHeight: '30vh', objectFit: 'contain' }} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <button type="button" className="btn-modern mode-card__cta" style={{ fontSize: '1.5rem', padding: '1rem', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', color: '#fff', fontWeight: 700, boxShadow: '0 8px 24px rgba(59,130,246,.45)' }} onClick={() => setTestModal(true)} disabled={tests.length === 0}>
          {tests.length === 0
            ? 'Falta test en la biblioteca'
            : assignment
            ? assignment.title
            : 'Elegir test'}
        </button>
        <button type="button" className="btn-modern btn-modern--primary mode-card__cta" style={{ fontSize: '1.5rem', padding: '1rem' }} onClick={onStart} disabled={!canStart || !allSelected}>
          {isHost ? 'Iniciar batalla' : 'Esperando al host…'}
        </button>
      </div>
      {isHost && room.players.length < 2 && (
        <p className="section-subtitle">Se necesitan al menos 2 jugadores.</p>
      )}
      {isHost && room.players.length >= 2 && !allSelected && (
        <p className="section-subtitle">Ambos jugadores deben elegir un test.</p>
      )}

      <Modal open={testModal} onClose={() => setTestModal(false)} title="Selecciona un test">
        {tests.length === 0 ? (
          <p className="section-subtitle">No tienes tests importados. Crea uno en la biblioteca.</p>
        ) : (
          <ul className="section-stack">
            {tests.map((test) => (
              <li key={test.id}>
                <button
                  type="button"
                  className="btn-modern mode-card__cta w-full text-left"
                  onClick={() => { onSelectTest(test); setTestModal(false); }}
                >
                  {test.title} · {test.subject}
                </button>
              </li>
            ))}
          </ul>
        )}
      </Modal>
    </div>
  );
}
