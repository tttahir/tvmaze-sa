import { useSyncExternalStore } from "react";
import { getFeatureFlag, subscribe } from "../core/featureFlags";

export function useFeatureFlag(name: string): boolean {
  return useSyncExternalStore(subscribe, () => getFeatureFlag(name));
}
