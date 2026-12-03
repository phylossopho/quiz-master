import type { ClassId } from '../../../types/player';
import { CharacterCoverFlow } from '../character-coverflow';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  avatar: ClassId;
  onChange: (id: ClassId) => void;
  onStart: () => void;
}

export function CharacterScreen({ avatar, onChange, onStart }: Props) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [pendingClass, setPendingClass] = useState<ClassId | null>(null);

  const handleCardClick = (classId: ClassId) => {
    setPendingClass(classId);
    setShowConfirm(true);
  };

  const handleConfirm = () => {
    if (pendingClass) {
      onStart();
    }
    setShowConfirm(false);
    setPendingClass(null);
  };

  const handleCancel = () => {
    setShowConfirm(false);
    setPendingClass(null);
  };

  return (
    <div className="section-card section-stack">
      <div>
        <h1 className="section-title">Elige tu personaje</h1>
        <p className="section-subtitle">Cada clase tiene ventaja y desventaja circular.</p>
      </div>
      <CharacterCoverFlow 
        value={avatar} 
        onChange={onChange}
        onCenterClick={handleCardClick}
      />
      
      <AnimatePresence>
        {showConfirm && pendingClass && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="confirm-modal-overlay"
            onClick={handleCancel}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="confirm-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="confirm-modal__title">¿Confirmar personaje?</h2>
              <p className="confirm-modal__subtitle">
                Has elegido <strong>{pendingClass}</strong>. ¿Quieres empezar la partida?
              </p>
              <div className="confirm-modal__actions">
                <button
                  type="button"
                  className="btn-modern btn-modern--secondary"
                  onClick={handleCancel}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn-modern btn-modern--primary"
                  onClick={handleConfirm}
                >
                  Empezar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}