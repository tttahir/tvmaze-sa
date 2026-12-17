import type { SessionError } from "@tvmaze-sa/types/sessions";
import { sessionsApi } from "lib/api";
import { setAuthenticatedSession } from "store/sessionStore";
import { resetClientFavorites } from "tasks/resetClientFavorites";

type LoginError = { errorCode: SessionError };

export async function login(email: string): Promise<LoginError | null> {
  try {
    const result = await sessionsApi.createSession(email.trim());
    if (typeof result === "string") return { errorCode: result };
    setAuthenticatedSession(result.user);
    resetClientFavorites();
    return null;
  } catch {
    return { errorCode: "SERVICE_UNAVAILABLE" };
  }
}
