import assert from "node:assert/strict";
import test from "node:test";
import { featureFlagsStore } from "store/featureFlags.js";
import { createServers } from "./fixtures/createServers.ts";

const initialFlags = { ...featureFlagsStore.getState() };
test.beforeEach(() => featureFlagsStore.setState(initialFlags));
test.afterEach(() => featureFlagsStore.setState(initialFlags));

test("changes registered flags without a session", async (context) => {
  const server = await createServers(context);

  for (const isEnabled of [true, false]) {
    const response = await server.apiRequest(
      "/feature-flags/isNewShowCardsEnabled?isEnabled=" + isEnabled,
    );
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(await response.json(), {
      ...initialFlags,
      isNewShowCardsEnabled: isEnabled,
    });
  }
});

test("supports additional registered flags through the same endpoint", async (context) => {
  featureFlagsStore.setState({
    ...initialFlags,
    isCompactSearchEnabled: false,
  });
  const server = await createServers(context);
  const response = await server.apiRequest(
    "/feature-flags/isCompactSearchEnabled?isEnabled=true",
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ...initialFlags,
    isCompactSearchEnabled: true,
  });
});

test("rejects invalid values and unknown names without changing flags", async (context) => {
  const server = await createServers(context);
  for (const query of [
    "",
    "?isEnabled=",
    "?isEnabled=yes",
    "?isEnabled=TRUE",
    "?isEnabled=1",
    "?isEnabled=true&isEnabled=false",
    "?isEnabled[value]=true",
  ]) {
    const response = await server.apiRequest(
      "/feature-flags/isNewShowCardsEnabled" + query,
    );
    assert.equal(response.status, 400, query);
    assert.equal(await response.text(), "INVALID_PARAMS");
  }
  for (const name of ["missingFlag", "toString", "constructor", "__proto__"]) {
    const response = await server.apiRequest(
      "/feature-flags/" + name + "?isEnabled=true",
    );
    assert.equal(response.status, 404, name);
    assert.equal(await response.text(), "NOT_FOUND");
  }
  assert.deepEqual(featureFlagsStore.getState(), initialFlags);
});
