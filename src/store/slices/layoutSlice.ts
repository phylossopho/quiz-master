import type { StateCreator } from 'zustand';
import type { BattleElementId, BattleLayout, ElementLayout } from '../../types/layout';
import { DEFAULT_ELEMENTS } from '../../lib/layout/constants';
import { loadElements, saveElements } from '../../lib/layout/storage';
import type { GameStore } from '../gameStore';

export interface LayoutSlice {
  elements: BattleLayout;
  selectedElement: BattleElementId | null;
  editing: boolean;
  snap: boolean;
  setElements: (elements: BattleLayout) => void;
  updateElement: (id: BattleElementId, patch: Partial<ElementLayout>) => void;
  selectElement: (id: BattleElementId | null) => void;
  setEditing: (editing: boolean) => void;
  setSnap: (snap: boolean) => void;
  commit: () => void;
  resetLayout: () => void;
}

function cloneDefaultElements(): BattleLayout {
  return structuredClone
    ? structuredClone(DEFAULT_ELEMENTS)
    : (JSON.parse(JSON.stringify(DEFAULT_ELEMENTS)) as BattleLayout);
}

const initial = loadElements() ?? cloneDefaultElements();

export const createLayoutSlice: StateCreator<GameStore, [], [], LayoutSlice> = (set, get) => ({
  elements: initial,
  selectedElement: null,
  editing: false,
  snap: true,
  setElements: (elements) => set({ elements }),
  updateElement: (id, patch) =>
    set((state) => ({
      elements: {
        ...state.elements,
        [id]: { ...state.elements[id], ...patch }
      }
    })),
  selectElement: (id) => set({ selectedElement: id }),
  setEditing: (editing) =>
    set({ editing, selectedElement: editing ? get().selectedElement : null }),
  setSnap: (snap) => set({ snap }),
  commit: () => saveElements(get().elements),
  resetLayout: () => {
    const fresh = cloneDefaultElements();
    saveElements(fresh);
    set({ elements: fresh, selectedElement: null, editing: false, snap: true });
  }
});