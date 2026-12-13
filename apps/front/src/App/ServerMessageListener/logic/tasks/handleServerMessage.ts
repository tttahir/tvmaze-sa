import type { ServerMessage } from "@tvmaze-sa/types/serverMessages";
import { setFeatureFlags } from "lib/featureFlags";

export function handleServerMessage(message: ServerMessage): void {
  switch (message.type) {
    case "FEATURE_FLAGS_UPDATED": {
      setFeatureFlags(message.payload);
      break;
    }
  }
}
