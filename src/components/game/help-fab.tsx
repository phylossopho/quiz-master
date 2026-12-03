interface Props {
  onClick: () => void;
}

export function HelpFab({ onClick }: Props) {
  return (
    <button
      type="button"
      aria-label="Ayuda de navegación"
      aria-keyshortcuts="F1"
      onClick={onClick}
      className="fab fab-help"
    >
      ?
    </button>
  );
}