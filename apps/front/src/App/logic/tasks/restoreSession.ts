import { sessionsApi } from "api/sessions/sessions.api";
import {
  getSessionUser,
  getSessionStatus,
  setAuthenticatedSession,
  setGuestSession,
  startSessionRestore,
  failSessionRestore,
} from "store/session/sessionStore";

let activeRequest: Promise<void> | null = null;

async function loadSession(): Promise<void> {
  startSessionRestore();
  const user = getSessionUser();
  const sessionStatus = getSessionStatus();
  try {
    const result = await sessionsApi.getCurrentSession();

    if (getSessionUser() !== user || getSessionStatus() !== sessionStatus)
      return;

    if (result === "UNAUTHORIZED") setGuestSession();
    else if (typeof result === "string") failSessionRestore();
    else setAuthenticatedSession(result.user);
  } catch {
    if (getSessionUser() === user && getSessionStatus() === sessionStatus) {
      failSessionRestore();
    }
  }
}

export function restoreSession(): Promise<void> {
  if (activeRequest) return activeRequest;
  const request = loadSession().finally(() => {
    if (activeRequest === request) activeRequest = null;
  });
  activeRequest = request;
  return request;
}
