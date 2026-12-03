import type { ClassId } from '../../types/player';
import { asset } from './base';
import type { SpriteState } from './types';

export const frontSprite = (id: ClassId, state: SpriteState) =>
  asset(`/imagenes/sprites/${id}/frente/${state}.webp`);

export const backSprite = (id: ClassId, state: SpriteState) =>
  asset(`/imagenes/sprites/${id}/espalda/${state}.webp`);

export const resultSprite = (id: ClassId, outcome: 'victoria' | 'derrota') =>
  asset(`/imagenes/sprites/${id}/${outcome}.webp`);