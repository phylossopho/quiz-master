import type { Level } from '../types/question';

export interface LevelOption {
  id: Level | null;
  title: string;
  description: string;
}

export const LEVEL_OPTIONS: LevelOption[] = [
  { id: null, title: 'Todas', description: 'Mezcla de los tres niveles.' },
  { id: 'facil', title: 'Fácil', description: 'Problemas directos de una operación.' },
  { id: 'medio', title: 'Medio', description: 'Operaciones combinadas.' },
  { id: 'dificil', title: 'Difícil', description: 'Problemas de varios pasos.' }
];