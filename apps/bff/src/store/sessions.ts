import type { User } from "@tvmaze-sa/types/sessions";

type SessionsState = Record<string, User | undefined>;

// В cookie хранится только ID сессии; здесь он связан с email пользователя.
const state: SessionsState = Object.create(null);

// Для tasks одобрен доступ к записям через get, set и remove.
export const sessionsStore = {
  get(sessionId: string): User | undefined {
    return state[sessionId];
  },

  set(sessionId: string, user: User): void {
    state[sessionId] = user;
  },

  remove(sessionId: string): void {
    delete state[sessionId];
  },
};
