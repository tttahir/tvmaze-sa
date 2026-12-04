import { useStore } from "zustand";
import { sessionStore, type SessionState } from "./sessionStore";

export const getSessionStoreState = (): SessionState => sessionStore.getState();

export const useSessionUser = () =>
  useStore(sessionStore, (state) => state.user);
export const useSessionStatus = () =>
  useStore(sessionStore, (state) => state.status);
