import type { DraftQuestion, Level, Question } from '../../../types/question';
import { validateDraft } from '../drafts';
import { inferLevel } from './levels';
import { pickDistractors } from './pickDistractors';

type RawRecord = Record<string, unknown>;

interface Option {
  id?: string;
  text: string;
}

function asString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  return text || null;
}

function optionList(value: unknown): Option[] {
  if (Array.isArray(value)) {
    return value
      .map((item): Option => {
        if (typeof item === 'string') return { text: item.trim() };
        if (!item || typeof item !== 'object') return { text: '' };
        const record = item as RawRecord;
        return {
          id: asString(record.id) ?? undefined,
          text: asString(record.texto) ?? asString(record.text) ?? asString(record.label) ?? ''
        };
      })
      .filter((option) => option.text);
  }

  if (value && typeof value === 'object') {
    return Object.entries(value as RawRecord)
      .map(([id, text]) => ({ id, text: asString(text) ?? '' }))
      .filter((option) => option.text);
  }

  return [];
}

function resolveOption(value: string, options: Option[]): string {
  const direct = options.find((option) => option.text === value);
  if (direct) return direct.text;

  const byId = options.find((option) => option.id === value);
  if (byId) return byId.text;

  const upper = value.toUpperCase();
  const byUpperId = options.find((option) => option.id?.toUpperCase() === upper);
  if (byUpperId) return byUpperId.text;

  return value;
}

function extractCorrect(raw: RawRecord, options: Option[]): string | null {
  const direct = asString(raw.correct);
  if (direct) return resolveOption(direct, options);

  const respuestaCorrecta = raw.respuesta_correcta;
  if (typeof respuestaCorrecta === 'string') {
    return resolveOption(respuestaCorrecta.trim(), options);
  }
  if (respuestaCorrecta && typeof respuestaCorrecta === 'object') {
    const record = respuestaCorrecta as RawRecord;
    const value =
      asString(record.textoCorrecto) ??
      asString(record.texto) ??
      asString(record.correct) ??
      asString(record.opcionCorrectaId) ??
      asString(record.id);
    if (value) return resolveOption(value, options);
  }

  const respuesta = raw.respuesta;
  if (typeof respuesta === 'string') return resolveOption(respuesta.trim(), options);
  if (respuesta && typeof respuesta === 'object') {
    const record = respuesta as RawRecord;
    const value =
      asString(record.textoCorrecto) ??
      asString(record.texto) ??
      asString(record.correct) ??
      asString(record.opcionCorrectaId) ??
      asString(record.id);
    if (value) return resolveOption(value, options);
  }

  return null;
}

function extractDistractorCandidates(
  raw: RawRecord,
  options: Option[],
  correct: string
): unknown[] {
  const candidates: unknown[] = [];
  for (const key of ['distractors', 'respuestas_incorrectas', 'incorrectas', 'incorrectos']) {
    const value = raw[key];
    if (Array.isArray(value)) candidates.push(...value);
  }

  for (const option of options) {
    if (option.text !== correct) candidates.push(option.text);
  }

  return candidates;
}

export function normalizeJsonQuestion(
  value: unknown,
  index: number,
  fallbackLevel: Level = 'facil'
): Question | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as RawRecord;
  const prompt = asString(raw.prompt) ?? asString(raw.pregunta) ?? asString(raw.question);
  if (!prompt) return null;

  const options = optionList(raw.opciones ?? raw.options);
  const correct = extractCorrect(raw, options);
  if (!correct) return null;

  const distractors = pickDistractors(
    correct,
    extractDistractorCandidates(raw, options, correct)
  );
  if (!distractors) return null;

  return {
    id: `q-${index + 1}`,
    prompt,
    correct,
    distractors,
    explanation:
      asString(raw.explanation) ?? asString(raw.explicacion) ?? asString(raw.explanation_text) ?? '',
    level: inferLevel(raw) ?? fallbackLevel
  };
}

export function draftFromJsonQuestion(value: unknown, index: number): DraftQuestion {
  if (!value || typeof value !== 'object') {
    const draft: DraftQuestion = {
      id: `q-${index + 1}`,
      prompt: '',
      correct: '',
      distractors: [],
      explanation: '',
      level: 'facil',
      issues: []
    };
    draft.issues = validateDraft(draft);
    return draft;
  }

  const raw = value as RawRecord;
  const options = optionList(raw.opciones ?? raw.options);
  const correct = extractCorrect(raw, options) ?? '';
  const distractors = extractDistractorCandidates(raw, options, correct).filter(
    (item): item is string => typeof item === 'string'
  );
  const draft: DraftQuestion = {
    id: `q-${index + 1}`,
    prompt: asString(raw.prompt) ?? asString(raw.pregunta) ?? asString(raw.question) ?? '',
    correct,
    distractors,
    explanation:
      asString(raw.explanation) ?? asString(raw.explicacion) ?? asString(raw.explanation_text) ?? '',
    level: inferLevel(raw),
    issues: []
  };
  draft.issues = validateDraft(draft);
  return draft;
}

export function collectJsonQuestions(root: RawRecord): unknown[] {
  if (Array.isArray(root.questions)) return root.questions;
  if (Array.isArray(root.preguntas)) return root.preguntas;

  if (Array.isArray(root.bloques)) {
    return root.bloques.flatMap((block) => {
      if (!block || typeof block !== 'object') return [];
      const record = block as RawRecord;
      return Array.isArray(record.preguntas) ? record.preguntas : [];
    });
  }

  return [];
}

export function jsonMetadata(root: RawRecord): { title: string | null; subject: string | null } {
  return {
    title: asString(root.titulo) ?? asString(root.title),
    subject: asString(root.materia) ?? asString(root.subject)
  };
}