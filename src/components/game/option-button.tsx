import { cn } from '../../lib/cn';
import { useSettings } from '../../hooks/useSettings';

interface Props {
  index: number;
  label: string;
  selected: boolean;
  correct: boolean;
  revealed: boolean;
  disabled: boolean;
  onClick: () => void;
}

export function OptionButton({ index, label, selected, correct, revealed, disabled, onClick }: Props) {
  const { settings } = useSettings();
  const stateClass = revealed
    ? correct
      ? 'is-correct'
      : ''
    : selected
      ? 'is-selected'
      : '';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={cn('option no-drag', stateClass)}
    >
      {settings.showNumbers && (
        <span className="option__number" aria-hidden="true">
          {index + 1}
        </span>
      )}
      <span className="option__label" style={{ fontSize: `${settings.answerSize}px` }}>
        {label}
      </span>
      {revealed && correct && (
        <span className="option__mark" aria-hidden="true">
          ✅
        </span>
      )}
    </button>
  );
}