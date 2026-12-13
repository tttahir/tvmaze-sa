import type { FeatureFlags } from "@tvmaze-sa/types/featureFlags";

let state: FeatureFlags = {
  isNewShowCardsEnabled: false,
};

export const featureFlagsStore = {
  getState: (): FeatureFlags => state,

  setState: (nextState: FeatureFlags): void => {
    state = { ...nextState };
  },
};
