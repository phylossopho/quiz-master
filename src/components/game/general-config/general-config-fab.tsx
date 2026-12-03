interface Props {
  onClick: () => void;
}

export function GeneralConfigFab({ onClick }: Props) {
  return (
    <button
      type="button"
      aria-label="Configuración general"
      onClick={onClick}
      className="fab"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M4 7h10" />
        <path d="M18 7h2" />
        <circle cx="16" cy="7" r="2" />
        <path d="M4 17h2" />
        <path d="M10 17h10" />
        <circle cx="8" cy="17" r="2" />
      </svg>
    </button>
  );
}