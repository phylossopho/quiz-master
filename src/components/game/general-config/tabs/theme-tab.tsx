import { ThemeSelector } from '../../../layout/theme-selector';

export function ThemeTab() {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium">Tema</span>
      <ThemeSelector />
    </div>
  );
}