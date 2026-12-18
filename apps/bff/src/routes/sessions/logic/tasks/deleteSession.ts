import { sessionsStore } from "store/sessions.js";

export function deleteSession(sessionId: string | null): void {
  if (!sessionId) return;

  sessionsStore.remove(sessionId);
}
