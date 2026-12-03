import type { SnapTarget } from '../../../types/layout';

interface Props {
  xs: SnapTarget[];
  ys: SnapTarget[];
}

export function LayoutGuides({ xs, ys }: Props) {
  return (
    <>
      {xs.map((t, i) => (
        <div
          key={`x-${i}`}
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-accent"
          style={{ left: t.v }}
        />
      ))}
      {ys.map((t, i) => (
        <div
          key={`y-${i}`}
          className="pointer-events-none absolute right-0 left-0 h-px bg-accent"
          style={{ top: t.v }}
        />
      ))}
    </>
  );
}