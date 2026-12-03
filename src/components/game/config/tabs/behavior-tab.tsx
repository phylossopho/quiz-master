import { useGameStore } from '../../../../store/gameStore';

export function BehaviorTab() {
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);

  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={settings.autoAdvance}
          onChange={(event) => setSettings({ autoAdvance: event.target.checked })}
        />
        Avanzar automáticamente a la siguiente pregunta
      </label>

      <label className="flex flex-col gap-2 text-sm">
        <span>
          Retardo del auto-avance: <strong>{settings.autoAdvanceMs} ms</strong>
        </span>
        <input
          type="range"
          min={100}
          max={1200}
          step={50}
          value={settings.autoAdvanceMs}
          disabled={!settings.autoAdvance}
          onChange={(event) => setSettings({ autoAdvanceMs: Number(event.target.value) })}
        />
        <span className="text-xs text-muted-fg">Solo en modo Práctica libre.</span>
      </label>
    </div>
  );
}