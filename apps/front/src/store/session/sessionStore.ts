import { createStore } from "zustand/vanilla";
import type { User } from "@tvmaze-sa/types/sessions";

export interface SessionState {
  user: User | null;
  status: "INITIALIZING" | "GUEST" | "AUTHENTICATED" | "ERROR";
}

export const sessionStore = createStore<SessionState>()(() => ({
  user: null,
  status: "INITIALIZING",
}));
