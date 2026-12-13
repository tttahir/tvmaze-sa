import assert from "node:assert/strict";
import test from "node:test";
import { getFeatureFlag, setFeatureFlags } from "lib/featureFlags";
import { subscribe } from "lib/featureFlags/core/featureFlags";

test.beforeEach(() => setFeatureFlags({}));

test("flags replace the previous snapshot and do not retain mutable input", () => {
  assert.equal(getFeatureFlag("isNewShowCardsEnabled"), false);
  assert.equal(getFeatureFlag("toString"), false);
  const flags = { isNewShowCardsEnabled: false };
  setFeatureFlags(flags);
  flags.isNewShowCardsEnabled = true;
  assert.equal(getFeatureFlag("isNewShowCardsEnabled"), false);
  setFeatureFlags({ isNewShowCardsEnabled: true });
  assert.equal(getFeatureFlag("isNewShowCardsEnabled"), true);
  setFeatureFlags({});
  assert.equal(getFeatureFlag("isNewShowCardsEnabled"), false);
});

test("notifications preserve boolean snapshots and support unsubscribing", (context) => {
  const getSnapshot = () => getFeatureFlag("isNewShowCardsEnabled");
  const snapshots: boolean[] = [];
  const unsubscribe = subscribe(() => {
    snapshots.push(getSnapshot());
  });
  context.after(unsubscribe);

  const before = getSnapshot();
  setFeatureFlags({ isCompactSearchEnabled: true });
  assert.equal(Object.is(before, getSnapshot()), true);
  setFeatureFlags({ isNewShowCardsEnabled: true });
  assert.equal(getSnapshot(), true);
  assert.deepEqual(snapshots, [false, true]);

  unsubscribe();
  setFeatureFlags({});
  assert.deepEqual(snapshots, [false, true]);
});
