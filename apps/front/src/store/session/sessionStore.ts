import { useStore } from "zustand";
import { createStore } from "zustand/vanilla";
import type { User } from "@tvmaze-sa/types/sessions";

export interface SessionState {
  user: User | null;
  status: "INITIALIZING" | "GUEST" | "AUTHENTICATED" | "ERROR";
}

const sessionStore = createStore<SessionState>()(() => ({
  user: null,
  status: "INITIALIZING",
}));

// Текущий пользователь
const selectSessionUser = (state: SessionState): User | null => state.user;
export const getSessionUser = (): User | null =>
  selectSessionUser(sessionStore.getState());
export const useSessionUser = (): User | null =>
  useStore(sessionStore, selectSessionUser);

// Статус сессии
const selectSessionStatus = (state: SessionState): SessionState["status"] =>
  state.status;
export const getSessionStatus = (): SessionState["status"] =>
  selectSessionStatus(sessionStore.getState());
export const useSessionStatus = (): SessionState["status"] =>
  useStore(sessionStore, selectSessionStatus);

export function setAuthenticatedSession(user: User): void {
  sessionStore.setState({ user, status: "AUTHENTICATED" });
}

export function setGuestSession(): void {
  sessionStore.setState({ user: null, status: "GUEST" });
}

export function startSessionRestore(): void {
  sessionStore.setState({ status: "INITIALIZING" });
}

export function failSessionRestore(): void {
  sessionStore.setState({ user: null, status: "ERROR" });
}
