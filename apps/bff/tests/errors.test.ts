import assert from "node:assert/strict";
import test from "node:test";
import { createServers } from "./fixtures/createServers.ts";

test("lets TVmaze reject a missing query and returns a frontend error code", async (context) => {
  const server = await createServers(context);
  const response = await server.request("");

  assert.equal(server.requests.length, 1);
  assert.equal(server.requests[0].searchParams.has("q"), false);
  assert.equal(response.status, 400);
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain\b/);
  assert.equal(await response.text(), "INVALID_PARAMS");

  await server.request("");
  assert.equal(server.requests.length, 2);
});

test("does not reject empty, whitespace or repeated queries in BFF", async (context) => {
  const server = await createServers(context);

  await server.search("query=");
  await server.search("query=%20");
  await server.search("query=a&query=b");

  assert.equal(server.requests.length, 2);
  assert.equal(server.requests[0].searchParams.get("q"), "");
  assert.equal(server.requests[1].searchParams.get("q"), "a,b");
});

test("cached empty and literal undefined queries do not hide a missing query", async (context) => {
  const server = await createServers(context);
  server.clearResults();

  await server.search("query=");
  await server.search("query=undefined");
  const requestsBeforeMissingQuery = server.requests.length;
  const response = await server.request("");

  assert.equal(response.status, 400);
  assert.equal(await response.text(), "INVALID_PARAMS");
  assert.equal(server.requests.length, requestsBeforeMissingQuery + 1);
  assert.equal(server.requests.at(-1)?.searchParams.has("q"), false);
});
