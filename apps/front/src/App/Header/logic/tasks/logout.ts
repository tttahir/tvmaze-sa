import { sessionsApi } from "api/sessions/sessions.api";
import { setGuestSession } from "store/session/writes";

export async function logout(): Promise<void> {
  try {
    await sessionsApi.deleteCurrentSession();
  } catch {
    // Ошибка запроса не мешает локальному выходу.
  }
  setGuestSession();
}
