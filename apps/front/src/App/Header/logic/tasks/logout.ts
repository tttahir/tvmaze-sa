import { sessionsApi } from "api/sessions/sessions.api";
import { getSessionUser, getSessionStatus } from "store/session/sessionStore";
import { expireSession } from "tasks/expireSession";

export async function logout(): Promise<void> {
  const user = getSessionUser();
  const sessionStatus = getSessionStatus();
  try {
    await sessionsApi.deleteCurrentSession();
  } catch {
    // Ошибка запроса не мешает локальному выходу.
  }
  if (getSessionUser() === user && getSessionStatus() === sessionStatus) {
    expireSession();
  }
}
