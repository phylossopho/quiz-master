import path from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import type { Question } from '../../src/types/question';
import { parseQuestionFile as parse } from '../../src/lib/questionParser';

let cache: Question[] | null = null;

function resolveBankPath(): string {
  const candidates = [
    path.resolve(process.cwd(), 'Aritmetica_basica_v3.txt'),
    path.join(__dirname, '..', '..', '..', 'Aritmetica_basica_v3.txt'),
    path.join(__dirname, '..', '..', 'Aritmetica_basica_v3.txt')
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  return candidates[0];
}

export function loadQuestionBank(): Question[] {
  if (cache) return cache;
  const text = readFileSync(resolveBankPath(), 'utf8');
  cache = parse(text);
  if (cache.length === 0) throw new Error('El banco de preguntas está vacío o es inválido');
  return cache;
}