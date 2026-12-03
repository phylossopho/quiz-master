import assert from 'node:assert/strict';
import { shuffle } from '../src/lib/shuffle';
import { parseQuestionFile } from '../src/lib/questionParser';
import { parseTestFile } from '../src/lib/tests';
import { toQuestion, validateDraft } from '../src/lib/tests/drafts';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const input = [1, 2, 3, 4, 5];
const shuffled = shuffle(input);
assert.equal(shuffled.length, input.length);
assert.deepEqual([...shuffled].sort((x, y) => x - y), input, 'shuffle conserva elementos');

const file = path.resolve(process.cwd(), 'Aritmetica_basica_v3.txt');
const text = readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
const questions = parseQuestionFile(text);
assert.equal(questions.length, 54, 'debe cargar 54 preguntas');
for (const q of questions) {
  assert.equal(q.distractors.length, 3);
  assert.ok(!q.distractors.includes(q.correct), 'ningún distractor coincide con la correcta');
}

const fixture = (name: string) =>
  readFileSync(path.resolve(process.cwd(), 'tests', 'fixtures', name), 'utf8');

const preguntas = parseTestFile(fixture('preguntas.json'), 'preguntas.json');
assert.equal(preguntas.title, 'Historia fixture');
assert.equal(preguntas.subject, 'Historia');
assert.equal(preguntas.questions.length, 2);
assert.ok(preguntas.questions.every((q) => q.distractors.length === 3));

const opciones = parseTestFile(fixture('opciones.json'), 'opciones.json');
assert.equal(opciones.questions[0].correct, '43');
assert.ok(!opciones.questions[0].distractors.includes('43'));

const bloques = parseTestFile(fixture('bloques.json'), 'bloques.json');
assert.equal(bloques.questions.length, 1);
assert.equal(bloques.questions[0].correct, 'Adverbio');

const cuatro = parseTestFile(fixture('cuatro-distractores.txt'), 'cuatro-distractores.txt');
assert.equal(cuatro.questions.length, 2);
assert.ok(cuatro.questions.every((q) => q.distractors.length === 3));

const jsonInvalido = parseTestFile(fixture('json-invalido.json'), 'json-invalido.json');
assert.equal(jsonInvalido.questions.length, 0, 'no debe haber preguntas válidas');
assert.equal(jsonInvalido.drafts?.length, 1, 'debe conservar el borrador');
assert.ok(
  jsonInvalido.drafts?.[0].issues.some((issue) => issue.field === 'correct'),
  'debe marcar falta de respuesta correcta'
);
assert.equal(toQuestion(jsonInvalido.drafts![0], jsonInvalido.id, 0), null);

const txtIncompleto = parseTestFile(fixture('txt-incompleto.txt'), 'txt-incompleto.txt');
assert.equal(txtIncompleto.questions.length, 0, 'no debe haber preguntas válidas');
assert.equal(txtIncompleto.drafts?.length, 2, 'debe conservar los dos borradores');
assert.ok(validateDraft(txtIncompleto.drafts![0]).length > 0);

const validDraft = preguntas.drafts![0];
assert.equal(toQuestion(validDraft, preguntas.id, 0)?.prompt, preguntas.questions[0].prompt);

console.log('unit tests OK');