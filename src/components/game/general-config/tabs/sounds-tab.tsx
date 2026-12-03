import { useGameStore } from '../../../../store/gameStore';
import { getSoundFiles, getSoundLabel } from '../../../../lib/sound/files';
import { playSound } from '../../../../lib/sound';

export function SoundsTab() {
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);
  const files = getSoundFiles();

  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={settings.soundEnabled}
          onChange={(event) => setSettings({ soundEnabled: event.target.checked })}
        />
        Activar sonidos
      </label>

      <label className="flex flex-col gap-2 text-sm">
        <span className="flex items-center justify-between">
          <span className="font-medium">Volumen</span>
          <strong>{settings.soundVolume}%</strong>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={settings.soundVolume}
          disabled={!settings.soundEnabled}
          onChange={(event) => setSettings({ soundVolume: Number(event.target.value) })}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm">
        <span className="font-medium">Sonido de respuesta correcta</span>
        <select
          value={settings.correctSound}
          onChange={(event) => setSettings({ correctSound: event.target.value })}
        >
          <option value="synth">Sintetizado (por defecto)</option>
          {files.map((src) => (
            <option key={src} value={src}>
              {getSoundLabel(src)}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="btn-modern btn-modern--primary"
          disabled={!settings.soundEnabled}
          onClick={() =>
            void playSound('correct', settings.soundEnabled, settings.soundVolume, settings.correctSound)
          }
        >
          Probar sonido
        </button>
        <span className="text-xs text-muted-fg">
          {!settings.soundEnabled
            ? 'Activa los sonidos para probar.'
            : settings.correctSound === 'synth'
              ? 'Se usará el efecto sintetizado.'
              : `Archivo: ${getSoundLabel(settings.correctSound)}`}
        </span>
      </div>

      <p className="text-xs text-muted-fg">
        Añade archivos <code>.mp3</code>, <code>.wav</code> u <code>.ogg</code> en la carpeta{' '}
        <code>sonidos/</code> de la raíz. Si el archivo seleccionado no está disponible, se usa el
        efecto sintetizado.
      </p>
    </div>
  );
}