import { useGameStore } from '../../../../store/gameStore';

interface SliderProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

function SizeSlider({ label, value, min = 10, max = 54, onChange }: SliderProps) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="flex items-center justify-between">
        <span className="font-medium">{label}</span>
        <strong>{value} px</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

export function TextTab() {
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);

  return (
    <div className="flex flex-col gap-4">
      <SizeSlider
        label="Tamaño de la pregunta"
        value={settings.questionSize}
        onChange={(questionSize) => setSettings({ questionSize })}
      />
      <SizeSlider
        label="Tamaño de las respuestas"
        value={settings.answerSize}
        onChange={(answerSize) => setSettings({ answerSize })}
      />
      <SizeSlider
        label="Tamaño del texto del HUD"
        value={settings.hudTextSize}
        min={14}
        max={64}
        onChange={(hudTextSize) => setSettings({ hudTextSize })}
      />
      <SizeSlider
        label="Tamaño de la barra de estado"
        value={settings.statusTextSize}
        onChange={(statusTextSize) => setSettings({ statusTextSize })}
      />
    </div>
  );
}