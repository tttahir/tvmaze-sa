import type { SessionError } from "@tvmaze-sa/types/sessions";
import { sessionsApi } from "lib/api";
import { setAuthenticatedSession } from "store/session/sessionStore";
import { resetClientFavorites } from "tasks/resetClientFavorites";

// TODO: и стоит подумать над интерфейсом таски login. Возвращать строку как ошибку звучит крайне не масштабируемо. Не плохо бы возвращать объект с потенциалом для расширения
export async function login(email: string): Promise<SessionError | null> {
  try {
    const result = await sessionsApi.createSession(email.trim());
    if (typeof result === "string") return result;
    setAuthenticatedSession(result.user);
    resetClientFavorites();
    return null;
  } catch {
    return "SERVICE_UNAVAILABLE";
  }
}
