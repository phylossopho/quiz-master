import { useState } from 'react';
import { Modal } from '../../ui/modal';
import { Button } from '../../ui/button';
import { LayoutTab } from './tabs/layout-tab';
import { DataTab } from './tabs/data-tab';
import { ButtonsTab } from './tabs/buttons-tab';
import { TextTab } from './tabs/text-tab';
import { BehaviorTab } from './tabs/behavior-tab';

type TabId = 'layout' | 'data' | 'buttons' | 'text' | 'behavior';

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'layout', label: 'Layout' },
  { id: 'data', label: 'Datos' },
  { id: 'buttons', label: 'Botones' },
  { id: 'text', label: 'Texto' },
  { id: 'behavior', label: 'Comportamiento' }
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function ConfigModal({ open, onClose }: Props) {
  const [tab, setTab] = useState<TabId>('layout');

  return (
    <Modal open={open} onClose={onClose} title="Configuración">
      <div role="tablist" aria-label="Secciones de configuración" className="mb-4 flex flex-wrap gap-2">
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
        {tab === 'layout' && <LayoutTab />}
        {tab === 'data' && <DataTab />}
        {tab === 'buttons' && <ButtonsTab />}
        {tab === 'text' && <TextTab />}
        {tab === 'behavior' && <BehaviorTab />}
      </div>
    </Modal>
  );
}