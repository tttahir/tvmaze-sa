import type { User } from "@tvmaze-sa/types/sessions";
import { sessionsStore } from "store/sessions.js";
import type { TaskResult } from "tasks/TaskResult.js";

export function getSession(
  sessionId: string | null,
): TaskResult<User, "UNAUTHORIZED"> {
  const user = sessionId ? sessionsStore.get(sessionId) : undefined;
  return user ? { data: user } : { errorCode: "UNAUTHORIZED" };
}
