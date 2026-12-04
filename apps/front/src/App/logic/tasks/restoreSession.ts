import { sessionsApi } from "api/sessions/sessions.api";
import { getSessionStoreState } from "store/session/reads";
import {
  setAuthenticatedSession,
  setGuestSession,
  startSessionRestore,
  failSessionRestore,
} from "store/session/writes";

let activeRequest: Promise<void> | null = null;

async function loadSession(): Promise<void> {
  startSessionRestore();
  const requestState = getSessionStoreState();
  try {
    const result = await sessionsApi.getCurrentSession();
    if (getSessionStoreState() !== requestState) return;
    if (result === "UNAUTHORIZED") setGuestSession();
    else if (typeof result === "string") failSessionRestore();
    else setAuthenticatedSession(result.user);
  } catch {
    if (getSessionStoreState() === requestState) failSessionRestore();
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
