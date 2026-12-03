import { useGameStore } from '../../../../store/gameStore';

export function NavigationTab() {
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);

  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={settings.showNavigationButtons}
          onChange={(event) => setSettings({ showNavigationButtons: event.target.checked })}
        />
        Mostrar botones de navegación
      </label>
      <p className="text-xs text-muted-fg">
        Añade “Atrás”, “Continuar” y “Salir” en pantalla. En Android el botón Atrás del sistema
        sigue funcionando; en Windows/Linux puedes usar teclado o estos botones.
      </p>
      <p className="text-xs text-muted-fg">
        Atajos: <kbd>1–4</kbd> o <kbd>A–D</kbd> para responder, <kbd>Enter</kbd>/<kbd>Espacio</kbd>
        para continuar y <kbd>Esc</kbd> para atrás.
      </p>
    </div>
  );
}