import { useState } from 'react';
import { Modal } from '../../ui/modal';
import { Button } from '../../ui/button';
import { ThemeTab } from './tabs/theme-tab';
import { TextTab } from './tabs/text-tab';
import { SoundsTab } from './tabs/sounds-tab';
import { AnimationsTab } from './tabs/animations-tab';
import { NavigationTab } from './tabs/navigation-tab';
import { DataTab } from './tabs/data-tab';

type TabId = 'theme' | 'text' | 'sounds' | 'animations' | 'navigation' | 'data';

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'theme', label: 'Tema' },
  { id: 'text', label: 'Texto' },
  { id: 'sounds', label: 'Sonidos' },
  { id: 'animations', label: 'Animaciones' },
  { id: 'data', label: 'Datos' },
  { id: 'navigation', label: 'Navegación' }
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function GeneralConfigModal({ open, onClose }: Props) {
  const [tab, setTab] = useState<TabId>('theme');

  return (
    <Modal open={open} onClose={onClose} title="Configuración general">
      <div role="tablist" aria-label="Secciones de configuración general" className="mb-4 flex flex-wrap gap-2">
        {TABS.map((item) => (
          <Button
            key={item.id}
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={tab === item.id ? 'ring-2 ring-accent' : ''}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <div role="tabpanel" className="min-h-[120px]">
        {tab === 'theme' && <ThemeTab />}
        {tab === 'text' && <TextTab />}
        {tab === 'sounds' && <SoundsTab />}
        {tab === 'animations' && <AnimationsTab />}
        {tab === 'navigation' && <NavigationTab />}
        {tab === 'data' && <DataTab />}
      </div>
    </Modal>
  );
}
