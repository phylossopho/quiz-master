import { useGameStore } from '../../store/gameStore';

export function StreakCounter() {
  const streak = useGameStore((s) => s.streak);
  return (
    <span
      aria-live="polite"
      className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 font-semibold text-fg"
      title="Racha de respuestas correctas"
    >
      <span aria-hidden>🔥</span>
      Racha {streak}
    </span>
  );
}