import { useTheme, setTheme, type Theme } from '../../store/themeStore';
import { Button } from '../ui/button';

const options: Array<{ id: Theme; label: string }> = [
  { id: 'light', label: '☀️ Light' },
  { id: 'dark', label: '🌑 Dark' },
  { id: 'light-hc', label: '☀️⚡ Light HC' },
  { id: 'dark-hc', label: '🌑⚡ Dark HC' }
];

export function ThemeSelector() {
  const theme = useTheme();
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Selector de tema">
      {options.map((option) => (
        <Button
          key={option.id}
          aria-pressed={theme === option.id}
          onClick={() => setTheme(option.id)}
          className={theme === option.id ? 'ring-2 ring-accent' : ''}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}