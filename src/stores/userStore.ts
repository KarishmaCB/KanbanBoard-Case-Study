import { create } from "zustand";
import { User } from "../types/index";

interface UserState {
  currentUser: User;
  setUser(user: User): void;
}

export const useUserStore = create<UserState>((set) => ({
  currentUser: { id: "1", name: "Admin", role: "admin" },
  setUser: (user) => set({ currentUser: user }),
}));
