export type ClassId =
  | 'guerrero'
  | 'guerrera'
  | 'mago'
  | 'maga'
  | 'arquero'
  | 'arquera'
  | 'caballero'
  | 'caballera'
  | 'asesino'
  | 'asesina'
  | 'clerigo'
  | 'sacerdotisa';

export type Gender = 'male' | 'female';

export interface CharacterClass {
  id: ClassId;
  name: string;
  gender: Gender;
}

export const CLASSES: CharacterClass[] = [
  { id: 'guerrero', name: 'Guerrero', gender: 'male' },
  { id: 'guerrera', name: 'Guerrera', gender: 'female' },
  { id: 'mago', name: 'Mago', gender: 'male' },
  { id: 'maga', name: 'Maga', gender: 'female' },
  { id: 'arquero', name: 'Arquero', gender: 'male' },
  { id: 'arquera', name: 'Arquera', gender: 'female' },
  { id: 'caballero', name: 'Caballero', gender: 'male' },
  { id: 'caballera', name: 'Caballera', gender: 'female' },
  { id: 'asesino', name: 'Asesino', gender: 'male' },
  { id: 'asesina', name: 'Asesina', gender: 'female' },
  { id: 'clerigo', name: 'Clérigo', gender: 'male' },
  { id: 'sacerdotisa', name: 'Sacerdotisa', gender: 'female' }
];

export interface Player {
  id: string;
  name: string;
  avatar: ClassId;
  connected: boolean;
  hp: number;
}