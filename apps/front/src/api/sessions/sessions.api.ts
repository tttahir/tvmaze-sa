import type { SessionError, SessionResponse } from "@tvmaze-sa/types/sessions";
import { Api, type RequestOptions } from "api/Api";
import { ApiError } from "api/ApiError";

class SessionsApi {
  private readonly api = new Api({
    credentials: "same-origin",
    cache: "no-store",
  });

  createSession(email: string) {
    return this.requestSession("/sessions/login", {
      method: "POST",
      body: { email },
    });
  }

  getCurrentSession() {
    return this.requestSession("/sessions/current");
  }

  deleteCurrentSession() {
    return this.api.request<void>("/sessions/logout", { method: "POST" });
  }

  private async requestSession(
    path: string,
    options?: RequestOptions,
  ): Promise<SessionResponse | SessionError> {
    try {
      return await this.api.request<SessionResponse>(path, options);
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      const code = await error.response.text();
      if (
        code === "INVALID_PARAMS" ||
        code === "UNAUTHORIZED" ||
        code === "SERVICE_UNAVAILABLE"
      ) {
        return code;
      }
      throw error;
    }
  }
}

export const sessionsApi = new SessionsApi();
