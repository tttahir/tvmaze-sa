import type { User } from "@tvmaze-sa/types/sessions";
import { sessionsStore } from "store/sessions.js";
import type { TaskResult } from "tasks/TaskResult.js";

export function getSession(
  sessionId: string | null,
): TaskResult<User, "UNAUTHORIZED"> {
  const user = sessionId ? sessionsStore[sessionId] : undefined;
  return user
    ? { isSuccess: true, data: user }
    : { isSuccess: false, errorCode: "UNAUTHORIZED" };
}
