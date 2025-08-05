// src/stores/uiStore.ts
import { create } from "zustand";

interface UIState {
  darkMode: boolean;
  lastSync?: string;
  undoStack: (() => void)[];
  error: string | null;
  pollInterval: number;
  toggleDarkMode(): void;
  setLastSync(ts: string): void;
  pushUndo(fn: () => void): void;
  undo(): void;
  setError(msg: string | null): void;
  setPollInterval(sec: number): void;
}

export const useUIStore = create<UIState>((set, get) => ({
  darkMode: false,
  lastSync: undefined,
  undoStack: [],
  error: null,
  pollInterval: 10,

  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

  setLastSync: (ts) => set({ lastSync: ts }),

  pushUndo: (fn) => set((s) => ({ undoStack: [fn, ...s.undoStack] })),

  undo: () => {
    const [fn, ...rest] = get().undoStack;
    if (fn) fn();
    set({ undoStack: rest });
  },

  setError: (msg) => set({ error: msg }),

  setPollInterval: (sec) => set({ pollInterval: sec }),
}));
