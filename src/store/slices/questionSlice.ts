import type { StateCreator } from 'zustand';
import type { Question } from '../../types/question';
import type { GameStore } from '../gameStore';

export interface QuestionSlice {
  questions: Question[];
  index: number;
  options: string[];
  selected: string | null;
  revealed: boolean;
  setQuestions: (questions: Question[]) => void;
  setOptions: (options: string[]) => void;
  select: (option: string) => void;
  reveal: () => void;
  next: () => void;
}

export const createQuestionSlice: StateCreator<GameStore, [], [], QuestionSlice> = (set) => ({
  questions: [],
  index: 0,
  options: [],
  selected: null,
  revealed: false,
  setQuestions: (questions) => set({ questions, index: 0, selected: null, revealed: false, options: [] }),
  setOptions: (options) => set({ options }),
  select: (option) => set({ selected: option }),
  reveal: () => set({ revealed: true }),
  next: () => set((s) => ({ index: s.index + 1, selected: null, revealed: false, options: [] }))
});