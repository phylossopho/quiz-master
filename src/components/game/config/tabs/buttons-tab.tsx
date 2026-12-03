import { useGameStore } from '../../../../store/gameStore';
import { Button } from '../../../ui/button';

export function ButtonsTab() {
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Densidad</span>
        <div className="flex gap-2" role="group" aria-label="Densidad de botones">
          <Button
            aria-pressed={settings.buttonDensity === 'compact'}
            onClick={() => setSettings({ buttonDensity: 'compact' })}
            className={settings.buttonDensity === 'compact' ? 'ring-2 ring-accent' : ''}
          >
            Compacta
          </Button>
          <Button
            aria-pressed={settings.buttonDensity === 'normal'}
            onClick={() => setSettings({ buttonDensity: 'normal' })}
            className={settings.buttonDensity === 'normal' ? 'ring-2 ring-accent' : ''}
          >
            Normal
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Distribución de respuestas</span>
        <div className="flex gap-2" role="group" aria-label="Distribución de respuestas">
          <Button
            aria-pressed={settings.answerLayout === 'list'}
            onClick={() => setSettings({ answerLayout: 'list' })}
            className={settings.answerLayout === 'list' ? 'ring-2 ring-accent' : ''}
          >
            Lista
          </Button>
          <Button
            aria-pressed={settings.answerLayout === 'grid'}
            onClick={() => setSettings({ answerLayout: 'grid' })}
            className={settings.answerLayout === 'grid' ? 'ring-2 ring-accent' : ''}
          >
            2×2
          </Button>
          <Button
            aria-pressed={settings.answerLayout === 'flex'}
            onClick={() => setSettings({ answerLayout: 'flex' })}
            className={settings.answerLayout === 'flex' ? 'ring-2 ring-accent' : ''}
          >
            Flex
          </Button>
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={settings.showNumbers}
          onChange={(event) => setSettings({ showNumbers: event.target.checked })}
        />
        Mostrar números 1–4 en las respuestas
      </label>
    </div>
  );
}