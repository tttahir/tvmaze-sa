import type { SessionResponse } from "@tvmaze-sa/types/sessions";
import { Api } from "api/Api";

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
