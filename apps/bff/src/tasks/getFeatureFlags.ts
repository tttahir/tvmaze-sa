import { featureFlagsStore } from "store/featureFlags.js";

export function getFeatureFlags() {
  return { ...featureFlagsStore.getState() };
}
