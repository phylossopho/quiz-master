import type { Level } from '../../../types/question';
import { LevelSelect } from '../level-select';

interface Props {
  onSelect: (level: Level | null) => void;
}

export function LevelScreen({ onSelect }: Props) {
  return <LevelSelect onSelect={onSelect} />;
}