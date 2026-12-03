import { useGameStore } from '../../../../store/gameStore';

export function AnimationsTab() {
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);

  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={settings.animations}
          onChange={(event) => setSettings({ animations: event.target.checked })}
        />
        Animaciones
      </label>
      <p className="text-xs text-muted-fg">
        Se aplican a toda la interfaz, incluida la batalla. Respeta la preferencia de movimiento
        reducido del sistema.
      </p>
    </div>
  );
}