import type { SessionError } from "@tvmaze-sa/types/sessions";
import { sessionsApi } from "api/sessions/sessions.api";
import { setAuthenticatedSession } from "store/session/writes";

export async function login(email: string): Promise<SessionError | null> {
  try {
    const result = await sessionsApi.createSession(email.trim());
    if (typeof result === "string") return result;
    setAuthenticatedSession(result.user);
    return null;
  } catch {
    return "SERVICE_UNAVAILABLE";
  }
}
