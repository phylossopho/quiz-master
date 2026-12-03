import type { TestSet, TestWarning } from '../../types/question';
import { parseQuestionDrafts } from '../questionParser';
import {
  collectJsonQuestions,
  draftFromJsonQuestion,
  jsonMetadata
} from './adapters';
import { normalizeTestSet } from './drafts';

function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `test-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function titleFromFilename(name: string): string {
  return name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Test importado';
}

function metadataFromText(text: string): { title: string | null; subject: string | null } {
  let title: string | null = null;
  let subject: string | null = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (/^\[TEST\]/i.test(line)) title = line.slice(6).trim() || null;
    if (/^\[MATERIA\]/i.test(line)) subject = line.slice(9).trim() || null;
  }
  return { title, subject };
}

function warning(message: string, severity: TestWarning['severity'] = 'warning'): TestWarning {
  return { message, severity };
}

export function parseTestFile(text: string, filename: string): TestSet {
  const clean = text.replace(/^\uFEFF/, '').trim();
  const now = new Date().toISOString();
  const fallbackTitle = titleFromFilename(filename);
  const base: TestSet = {
    id: newId(),
    title: fallbackTitle,
    subject: 'General',
    createdAt: now,
    updatedAt: now,
    questions: [],
    drafts: [],
    warnings: []
  };

  if (!clean) {
    return normalizeTestSet({
      ...base,
      warnings: [warning('El archivo está vacío.', 'error')]
    });
  }

  if (clean.startsWith('{')) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(clean) as unknown;
    } catch {
      return normalizeTestSet({
        ...base,
        warnings: [warning('JSON inválido: no se pudo leer el archivo.', 'error')]
      });
    }
    if (!parsed || typeof parsed !== 'object') {
      return normalizeTestSet({
        ...base,
        warnings: [warning('JSON inválido: la raíz debe ser un objeto.', 'error')]
      });
    }

    const obj = parsed as Record<string, unknown>;
    const rawQuestions = collectJsonQuestions(obj);
    const warnings: TestWarning[] = [];
    if (rawQuestions.length === 0) {
      warnings.push(
        warning('No se encontraron preguntas. Revisa el archivo o agrega preguntas manualmente.', 'error')
      );
    }

    const drafts = rawQuestions.map((question, index) => draftFromJsonQuestion(question, index));
    const meta = jsonMetadata(obj);
    const id = typeof obj.id === 'string' && obj.id ? obj.id : base.id;
    const createdAt = typeof obj.createdAt === 'string' ? obj.createdAt : now;
    const updatedAt = typeof obj.updatedAt === 'string' ? obj.updatedAt : now;

    return normalizeTestSet({
      ...base,
      id,
      title: meta.title ?? fallbackTitle,
      subject: meta.subject ?? 'General',
      createdAt,
      updatedAt,
      drafts,
      warnings
    });
  }

  const meta = metadataFromText(clean);
  const drafts = parseQuestionDrafts(clean);
  const warnings: TestWarning[] = [];
  if (drafts.length === 0) {
    warnings.push(
      warning('No se encontraron preguntas [P]. Revisa el archivo o agrega preguntas manualmente.', 'error')
    );
  }

  return normalizeTestSet({
    ...base,
    title: meta.title ?? fallbackTitle,
    subject: meta.subject ?? 'General',
    drafts,
    warnings
  });
}