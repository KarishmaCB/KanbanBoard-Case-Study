import { create } from "zustand";
import produce from "immer";
import { Issue, Status } from "../types/index";
import { sortIssues } from "../utils/sorting";
import { useUIStore } from "./uiStore";

interface MoveAction {
  id: string;
  from: Status;
  to: Status;
}

interface IssueState {
  issues: Issue[];
  loading: boolean;
  error: string | null;
  updatingIds: string[];

  lastIssuesSnapshot: Issue[] | null;
  lastAction: MoveAction | null;

  setIssues(issues: Issue[]): void;
  fetchIssues(): Promise<void>;

  moveIssue(id: string, to: Status): Promise<void>;

  undo(): void;
  clearLastAction(): void;
}

export const useIssueStore = create<IssueState>((set, get) => ({
  issues: [],
  loading: false,
  error: null,
  updatingIds: [],

  lastIssuesSnapshot: null,
  lastAction: null,

  setIssues: (issues) => set({ issues }),

  fetchIssues: async () => {
    set({ loading: true, error: null });
    try {
      const { fetchIssues } = await import("../services/api");
      const data = await fetchIssues();
      const merged = data.map((srv) => {
        const local = get().issues.find((i) => i.id === srv.id);
        return local ? { ...srv, status: local.status } : srv;
      });

      set({ issues: sortIssues(merged), loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  moveIssue: async (id, to) => {
    const { issues } = get();
    const snapshot = [...issues];
    const from = issues.find((i) => i.id === id)!.status;

    set(
      produce((state: IssueState) => {
        state.lastIssuesSnapshot = snapshot;
        state.lastAction = { id, from, to };

        state.issues = sortIssues(
          state.issues.map((i) => (i.id === id ? { ...i, status: to } : i))
        );
        state.updatingIds.push(id);
      })
    );

    try {
      const { updateIssueStatus } = await import("../services/api");
      await updateIssueStatus(id, to);
      set(
        produce((state: IssueState) => {
          state.updatingIds = state.updatingIds.filter((x) => x !== id);
        })
      );
    } catch (e: any) {
      set({ issues: snapshot, error: e.message });
    }
  },

  undo: () => {
    const snap = get().lastIssuesSnapshot;
    if (!snap) return;
    set({ issues: snap, lastIssuesSnapshot: null, lastAction: null });
  },

  clearLastAction: () => set({ lastIssuesSnapshot: null, lastAction: null }),
}));
