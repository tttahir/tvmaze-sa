import assert from "node:assert/strict";
import test from "node:test";
import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import type { SearchShowsResponse } from "@tvmaze-sa/types/shows";
import { createServers } from "./fixtures/createServers.ts";
import { loginSession } from "./fixtures/loginSession.ts";

test("isolates favorites and cached search flags by session user", async (context) => {
  const server = await createServers(context);
  const alice = await loginSession(server, "personal-alice@example.com");
  const bob = await loginSession(server, "personal-bob@example.com");
  const aliceHeaders = { Cookie: alice.cookie };
  const bobHeaders = { Cookie: bob.cookie };
  const request = (cookie: string, path: string, method = "GET") =>
    server.apiRequest(path, { method, headers: { Cookie: cookie } });

  await server.search("query=personal-flags");
  for (const [cookie, id] of [
    [alice.cookie, 1],
    [bob.cookie, 1],
    [bob.cookie, 2],
  ] as const) {
    assert.equal(
      (await request(cookie, `/favorites/${id}`, "PUT")).status,
      204,
    );
  }
  await request(alice.cookie, "/favorites/1", "DELETE");
  const aliceList = await request(alice.cookie, "/favorites");
  assert.equal(aliceList.headers.get("cache-control"), "no-store");
  assert.equal(((await aliceList.json()) as FavoritesResponse).items.length, 0);
  const bobList = (await (
    await request(bob.cookie, "/favorites")
  ).json()) as FavoritesResponse;
  assert.deepEqual(bobList.items.map(({ id }) => id).sort(), [1, 2]);

  for (const [headers, expected] of [
    [aliceHeaders, [false, false, false]],
    [bobHeaders, [true, true, false]],
    [{}, [false, false, false]],
  ] as const) {
    const response = await server.apiRequest("/shows?query=personal-flags", {
      headers,
    });
    const data = (await response.json()) as SearchShowsResponse;
    assert.deepEqual(
      data.items.map(({ isFavorite }) => isFavorite),
      expected,
    );
  }
  assert.equal(
    server.requests.filter(({ pathname }) => pathname === "/search/shows")
      .length,
    1,
  );

  const spoofed = await request(
    alice.cookie,
    "/favorites?email=personal-bob@example.com",
  );
  assert.equal(((await spoofed.json()) as FavoritesResponse).items.length, 0);
});

test("preserves favorites after logout and login with the same normalized email", async (context) => {
  const server = await createServers(context);
  const first = await loginSession(server, " Returning@Example.COM ");
  await server.search("query=returning-favorites");
  const added = await server.apiRequest("/favorites/3", {
    method: "PUT",
    headers: { Cookie: first.cookie },
  });
  assert.equal(added.status, 204);
  await server.apiRequest("/sessions/logout", {
    method: "POST",
    headers: { Cookie: first.cookie },
  });
  const second = await loginSession(server, "returning@example.com");
  assert.notEqual(first.cookie, second.cookie);
  const response = await server.apiRequest("/favorites", {
    headers: { Cookie: second.cookie },
  });
  const data = (await response.json()) as FavoritesResponse;
  assert.deepEqual(
    data.items.map(({ id }) => id),
    [3],
  );
  assert.equal(data.items[0].isFavorite, true);
});
