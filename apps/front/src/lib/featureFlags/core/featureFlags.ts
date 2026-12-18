import type { FeatureFlags } from "@tvmaze-sa/types/featureFlags";

let flags: FeatureFlags = {};
const listeners = new Set<() => void>();

export function getFeatureFlag(name: string): boolean {
  return Object.hasOwn(flags, name) ? flags[name] : false;
}

export function setFeatureFlags(nextFlags: FeatureFlags): void {
  flags = { ...nextFlags };

  for (const listener of listeners) listener();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}
