import type { GameMode } from '../../../types/game';
import { ModeSelect } from '../mode-select';

interface Props {
  onSelect: (mode: GameMode) => void;
  onLibrary: () => void;
}

export function MenuScreen({ onSelect, onLibrary }: Props) {
  return <ModeSelect onSelect={onSelect} onLibrary={onLibrary} />;
}