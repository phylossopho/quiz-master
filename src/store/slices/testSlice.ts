import type { StateCreator } from 'zustand';
import type { TestSet } from '../../types/question';
import {
  deleteTest,
  loadTests,
  normalizeTestSet,
  parseTestFile,
  upsertTest
} from '../../lib/tests';
import type { GameStore } from '../gameStore';

export interface TestSlice {
  tests: TestSet[];
  activeTestId: string | null;
  importTest: (file: File) => Promise<TestSet>;
  updateTest: (test: TestSet) => void;
  removeTest: (id: string) => void;
  setActiveTest: (id: string | null) => void;
}

const initial = loadTests();

export const createTestSlice: StateCreator<GameStore, [], [], TestSlice> = (set) => ({
  tests: initial,
  activeTestId: null,
  importTest: async (file) => {
    let text: string;
    try {
      text = await file.text();
    } catch {
      throw new Error(`No se pudo leer “${file.name}”.`);
    }
    let test: TestSet;
    try {
      test = parseTestFile(text, file.name);
    } catch (cause) {
      const detail = cause instanceof Error ? cause.message : 'formato no reconocido';
      throw new Error(`“${file.name}”: ${detail}`);
    }
    const tests = upsertTest(test);
    set({ tests });
    return test;
  },
  updateTest: (test) => {
    const updated = normalizeTestSet({
      ...test,
      updatedAt: new Date().toISOString()
    });
    const tests = upsertTest(updated);
    set({ tests });
  },
  removeTest: (id) => {
    const tests = deleteTest(id);
    set((state) => ({
      tests,
      activeTestId: state.activeTestId === id ? null : state.activeTestId
    }));
  },
  setActiveTest: (id) => set({ activeTestId: id })
});