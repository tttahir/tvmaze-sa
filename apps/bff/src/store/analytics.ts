export interface AnalyticsEvent {
  [field: string]: unknown;
  email: string | null;
}

const MAX_EVENTS = 5_000;
const state: AnalyticsEvent[] = [];

export const analyticsStore = {
  get(): readonly AnalyticsEvent[] {
    return state;
  },

  set(event: AnalyticsEvent): void {
    if (state.length === MAX_EVENTS) state.shift();
    state.push(event);
  },
};
