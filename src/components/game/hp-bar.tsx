import { MAX_HP } from '../../lib/combat';
import { useSettings } from '../../hooks/useSettings';

interface Props {
  value: number;
  side: 'left' | 'right';
  label: string;
}

export function HpBar({ value, side, label }: Props) {
  const { settings } = useSettings();
  const pct = Math.max(0, Math.min(100, (value / MAX_HP) * 100));
  const fillClass = pct <= 25 ? 'hp__fill--low' : pct <= 50 ? 'hp__fill--mid' : '';

  const baseSize = Math.max(16, settings.hudTextSize || 18);
  const valueSize = Math.round(baseSize * 1.15);

  return (
    <div className="hp">
      <div
        className={'hp__label' + (side === 'right' ? ' hp__label--right' : '')}
      >
        <span
          className="hp__name"
          style={{ fontSize: `${baseSize}px` }}
        >
          {label}
        </span>
        <span
          className="hp__value"
          style={{ fontSize: `${valueSize}px` }}
        >
          {value}/{MAX_HP}
        </span>
      </div>
      <div className="hp__track">
        <div
          className={'hp__fill ' + fillClass}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}