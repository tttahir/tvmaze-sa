import type { FeatureFlags } from "@tvmaze-sa/types/featureFlags";
import type { TaskResult } from "tasks/TaskResult.js";
import { featureFlagsStore } from "store/featureFlags.js";
import { publishServerMessage } from "lib/serverMessages/index.js";

export function setFeatureFlag(
  name: string,
  isEnabled: boolean,
): TaskResult<FeatureFlags, "NOT_FOUND"> {
  const flags = featureFlagsStore.getState();
  if (!Object.hasOwn(flags, name)) return { errorCode: "NOT_FOUND" };
  if (flags[name] === isEnabled) return { data: flags };

  const nextFlags = { ...flags, [name]: isEnabled };
  featureFlagsStore.setState(nextFlags);
  publishServerMessage({
    type: "FEATURE_FLAGS_UPDATED",
    payload: nextFlags,
  });
  return { data: nextFlags };
}
