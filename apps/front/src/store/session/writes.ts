import type { User } from "@tvmaze-sa/types/sessions";
import { sessionStore } from "./sessionStore";

export function setAuthenticatedSession(user: User): void {
  sessionStore.setState({ user, status: "AUTHENTICATED" });
}

export function setGuestSession(): void {
  sessionStore.setState({ user: null, status: "GUEST" });
}

export function startSessionRestore(): void {
  sessionStore.setState({ status: "INITIALIZING" });
}

export function failSessionRestore(): void {
  sessionStore.setState({ user: null, status: "ERROR" });
}
