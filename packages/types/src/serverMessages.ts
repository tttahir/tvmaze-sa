import type { FeatureFlags } from "./featureFlags.js";

export type ServerMessage = {
  type: "FEATURE_FLAGS_UPDATED";
  payload: FeatureFlags;
};
