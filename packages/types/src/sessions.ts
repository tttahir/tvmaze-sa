export interface User {
  email: string;
}

export interface SessionResponse {
  user: User;
}

export type SessionError =
  "INVALID_PARAMS" | "UNAUTHORIZED" | "SERVICE_UNAVAILABLE";
