import type { ClassId } from '../../types/player';
import { asset } from './base';

export const portrait = (id: ClassId | 'incognito') => asset(`/imagenes/${id}.webp`);