import { useEffect, useId, useRef, type ReactNode } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ open, onClose, title, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const closeFromPopRef = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      closeFromPopRef.current = false;
      dialog.showModal();
      if (!window.history.state?.modal) {
        window.history.pushState({ ...window.history.state, modal: true }, '');
      }
    } else if (!open && dialog.open) {
      dialog.close();
      if (window.history.state?.modal) {
        closeFromPopRef.current = true;
        window.history.back();
      }
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPop = () => {
      if (closeFromPopRef.current) return;
      if (!window.history.state?.modal) onClose();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [open, onClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className="w-[min(92vw,720px)] rounded-2xl border border-border bg-card p-0 text-fg shadow-2xl backdrop:bg-slate-950/60"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 id={titleId} className="text-lg font-semibold">
          {title}
        </h2>
        <button
          type="button"
          aria-label="Cerrar configuración"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-xl leading-none hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          ×
        </button>
      </div>
      <div className="max-h-[70vh] overflow-y-auto p-4">{children}</div>
    </dialog>
  );
}