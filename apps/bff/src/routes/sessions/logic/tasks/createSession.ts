import { randomUUID } from "node:crypto";
import { sessionsStore } from "store/sessions.js";
import { deleteSession } from "./deleteSession.ts";

export function createSession(email: string, previousSessionId: string | null) {
  const sessionId = randomUUID();
  const user = { email };
  sessionsStore.set(sessionId, user);
  deleteSession(previousSessionId);
  return { sessionId, user };
}
