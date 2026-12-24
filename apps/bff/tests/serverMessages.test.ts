import assert from "node:assert/strict";
import test from "node:test";
import type { FeatureFlags } from "@tvmaze-sa/types/featureFlags";
import type { ServerMessage } from "@tvmaze-sa/types/serverMessages";
import { publishServerMessage } from "lib/serverMessages/index.js";
import { featureFlagsStore } from "store/featureFlags.js";
import { connectEventStream } from "./fixtures/connectEventStream.ts";
import { createServers } from "./fixtures/createServers.ts";

test(
  "broadcasts to all clients and restores current flags on reconnect",
  {
    timeout: 10_000,
  },
  async (context) => {
    const previousFlags = featureFlagsStore.get();
    context.after(() => featureFlagsStore.set(previousFlags));
    const initialFlags = {
      isNewShowCardsEnabled: false,
      isCompactSearchEnabled: false,
    };
    featureFlagsStore.set(initialFlags);
    const server = await createServers(context);
    const first = await connectEventStream(server.baseUrl, context);
    const second = await connectEventStream(server.baseUrl, context);
    const message = (payload: FeatureFlags) => ({
      type: "FEATURE_FLAGS_UPDATED",
      payload,
    });

    assert.deepEqual(await first.nextMessage(), message(initialFlags));
    assert.deepEqual(await second.nextMessage(), message(initialFlags));

    const incompleteMessages: unknown[] = [
      { payload: initialFlags },
      { type: "FEATURE_FLAGS_UPDATED" },
    ];
    for (const incompleteMessage of incompleteMessages) {
      publishServerMessage(incompleteMessage as ServerMessage);
    }

    const enableCards = () =>
      server.apiRequest("/feature-flags/isNewShowCardsEnabled?isEnabled=true");
    assert.equal((await enableCards()).status, 200);
    const enabled = { ...initialFlags, isNewShowCardsEnabled: true };
    assert.deepEqual(await first.nextMessage(), message(enabled));
    assert.deepEqual(await second.nextMessage(), message(enabled));

    // Repeating the same value must not enqueue another notification.
    await enableCards();
    await server.apiRequest(
      "/feature-flags/isCompactSearchEnabled?isEnabled=true",
    );
    const both = { ...enabled, isCompactSearchEnabled: true };
    assert.deepEqual(await first.nextMessage(), message(both));
    assert.deepEqual(await second.nextMessage(), message(both));

    first.close();
    await server.apiRequest(
      "/feature-flags/isNewShowCardsEnabled?isEnabled=false",
    );
    const updated = { ...both, isNewShowCardsEnabled: false };
    assert.deepEqual(await second.nextMessage(), message(updated));

    const reconnected = await connectEventStream(server.baseUrl, context);
    assert.deepEqual(await reconnected.nextMessage(), message(updated));
  },
);
