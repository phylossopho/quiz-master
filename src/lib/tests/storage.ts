import type { TestSet } from '../../types/question';
import { isTestSet } from './validation';

const KEY = 'batalla-rpg-tests';

export function loadTests(): TestSet[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTestSet);
  } catch {
    return [];
  }
}

export function saveTests(tests: TestSet[]): void {
  localStorage.setItem(KEY, JSON.stringify(tests));
}

export function upsertTest(test: TestSet): TestSet[] {
  const tests = loadTests();
  const index = tests.findIndex((item) => item.id === test.id);
  if (index >= 0) tests[index] = test;
  else tests.unshift(test);
  saveTests(tests);
  return tests;
}

export function deleteTest(id: string): TestSet[] {
  const tests = loadTests().filter((test) => test.id !== id);
  saveTests(tests);
  return tests;
}