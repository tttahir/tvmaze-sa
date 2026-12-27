export function isAnalyticsEventBatch(events: unknown): events is object[] {
  return (
    Array.isArray(events) &&
    events.every(
      (event: unknown) =>
        typeof event === "object" && event !== null && !Array.isArray(event),
    )
  );
}
