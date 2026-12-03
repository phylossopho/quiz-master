import { asset } from './base';

export const background = (n: number) =>
  asset(`/imagenes/fondos/back_${String(n).padStart(2, '0')}.webp`);