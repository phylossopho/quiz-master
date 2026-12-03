import { useGameStore } from '../../../../store/gameStore';
import { BATTLE_ELEMENT_IDS } from '../../../../lib/layout/constants';
import type { BattleElementId } from '../../../../types/layout';
import { Button } from '../../../ui/button';

const LABELS: Record<BattleElementId, string> = {
  status: 'Estado (preguntas/racha)',
  battle: 'Contenedor de batalla',
  background: 'Fondo',
  player: 'Sprite jugador',
  enemy: 'Sprite enemigo',
  hud: 'Contenedor HUD (transparente)',
  'hud-player': 'HUD jugador',
  'hud-enemy': 'HUD enemigo',
  question: 'Pregunta',
  answers: 'Respuestas',
  feedback: 'Feedback'
};

export function LayoutTab() {
  const {
    editing,
    snap,
    selectedElement,
    selectElement,
    setEditing,
    setSnap,
    resetLayout
  } = useGameStore();
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);

  const backgroundOpacity = settings.backgroundOpacity ?? 1;
  const opacityPercent = Math.round(backgroundOpacity * 100);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          aria-pressed={editing}
          onClick={() => setEditing(!editing)}
          className={editing ? 'ring-2 ring-accent' : ''}
        >
          {editing ? 'Terminar edición' : 'Personalizar'}
        </Button>
        <label className="flex items-center gap-1 text-xs text-muted-fg">
          <input
            type="checkbox"
            checked={snap}
            onChange={(event) => setSnap(event.target.checked)}
          />
          Imanes
        </label>
        <Button type="button" onClick={resetLayout}>
          Restablecer layout
        </Button>
      </div>

      <label className="flex flex-col gap-1 text-sm">
        <span>Elemento seleccionado</span>
        <select
          value={selectedElement ?? ''}
          onChange={(event) =>
            selectElement((event.target.value || null) as BattleElementId | null)
          }
          className="min-h-touch rounded-lg border border-border bg-card px-2"
        >
          <option value="">Seleccionar…</option>
          {BATTLE_ELEMENT_IDS.map((id) => (
            <option key={id} value={id}>
              {LABELS[id]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm">
        <span className="flex items-center justify-between">
          <span className="font-medium">Transparencia del fondo</span>
          <strong>{opacityPercent}%</strong>
        </span>
        <input
          type="range"
          min={10}
          max={100}
          step={5}
          value={opacityPercent}
          onChange={(event) =>
            setSettings({ backgroundOpacity: Number(event.target.value) / 100 })
          }
          aria-label="Transparencia del fondo"
        />
      </label>

      <p className="text-xs text-muted-fg">
        Activa Personalizar y arrastra los elementos en la pantalla de batalla. Los imanes alinean
        con los bordes de los demás elementos.
      </p>
    </div>
  );
}