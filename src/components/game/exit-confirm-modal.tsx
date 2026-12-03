import { Modal } from '../ui/modal';

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function ExitConfirmModal({ open, onClose, onConfirm }: Props) {
  return (
    <Modal open={open} onClose={onClose} title="Salir de la batalla">
      <div className="section-stack">
        <p className="section-subtitle">
          ¿Seguro que quieres salir? Perderás el progreso de esta batalla.
        </p>
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" className="btn-modern" onClick={onClose}>
            Seguir jugando
          </button>
          <button
            type="button"
            className="btn-modern test-card__action test-card__action--danger"
            onClick={onConfirm}
          >
            Salir
          </button>
        </div>
      </div>
    </Modal>
  );
}