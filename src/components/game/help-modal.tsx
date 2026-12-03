import { Modal } from '../ui/modal';

interface Props {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  ['1–4 / A–D', 'Elegir respuesta'],
  ['Enter / Espacio', 'Continuar'],
  ['Esc', 'Atrás o cerrar'],
  ['Tab / Shift+Tab', 'Mover foco'],
  ['F1', 'Abrir esta ayuda']
];

export function HelpModal({ open, onClose }: Props) {
  return (
    <Modal open={open} onClose={onClose} title="Ayuda de navegación">
      <div className="section-stack">
        <p className="section-subtitle">
          En Windows/Linux usa el teclado o activa los botones en Configuración general →
          Navegación. En Android usa el botón Atrás del sistema.
        </p>
        <dl className="help-list">
          {SHORTCUTS.map(([keys, action]) => (
            <div key={keys} className="help-list__row">
              <dt>
                <kbd>{keys}</kbd>
              </dt>
              <dd>{action}</dd>
            </div>
          ))}
        </dl>
        <p className="section-subtitle">
          Los atajos no se activan mientras escribes en un campo. El foco siempre queda visible.
        </p>
        <button type="button" className="btn-modern btn-modern--primary mode-card__cta" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </Modal>
  );
}