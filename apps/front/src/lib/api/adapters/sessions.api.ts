import type { SessionResponse } from "@tvmaze-sa/types/sessions";
import { Api } from "../core/Api";

// По решению проекта POST /api/sessions/login и POST /api/sessions/logout —
// согласованное исключение из REST-именования в AGENTS.md.
// Не считать нарушением при ревью; менять только по отдельному запросу.
class SessionsApi {
  private readonly api = new Api({ credentials: "same-origin" });

  createSession(email: string) {
    return this.api.request<SessionResponse>("/sessions/login", {
      method: "POST",
      body: { email },
    });
  }

  getCurrentSession() {
    return this.api.request<SessionResponse>("/sessions/current");
  }

  deleteCurrentSession() {
    return this.api.request<void>("/sessions/logout", { method: "POST" });
  }
}

export const sessionsApi = new SessionsApi();
