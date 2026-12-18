import type { FeatureFlags } from "@tvmaze-sa/types/featureFlags";

let state: FeatureFlags = {
  isNewShowCardsEnabled: false,
};

// Для tasks одобрен доступ к флагам через get и set.
export const featureFlagsStore = {
  get(): FeatureFlags {
    return state;
  },

  set(nextState: FeatureFlags): void {
    state = { ...nextState };
  },
};
