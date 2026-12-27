import { analyticsStore } from "store/analytics.js";
import { getSession } from "tasks/getSession.js";

export function saveAnalyticsEvents(
  events: readonly object[],
  sessionId: string | null,
): void {
  const email = getSession(sessionId).data?.email ?? null;

  for (const event of events) {
    analyticsStore.set({ ...event, email });
  }
}
