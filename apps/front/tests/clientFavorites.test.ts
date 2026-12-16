import { authenticate, favoritesData } from "./fixtures/client";
import assert from "node:assert/strict";
import test from "node:test";
import { getSessionStatus } from "store/session/sessionStore";
import {
  getFavoritesCount,
  setFavoritesCount,
} from "store/favoritesCountStore";
import { searchStore } from "App/SearchPage/store/searchStore";
import { favoritesStore } from "App/FavoritesPage/store/favoritesStore";
import { expireSession } from "tasks/expireSession";
import { loadFavorites } from "tasks/loadFavorites";
import { toggleFavorite } from "App/components/ShowList/ShowListItem/FavoriteToggle/logic/tasks/toggleFavorite";

test.beforeEach(() => expireSession());

test("guest favorites loading does not send requests or change the count", async (context) => {
  const fetch = context.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected guest request");
  });
  assert.deepEqual(await loadFavorites(), { status: "UNAUTHORIZED" });
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(getFavoritesCount(), 0);
});

test("successful changes update the count", async (context) => {
  authenticate();
  setFavoritesCount(1);
  const methods: string[] = [];
  context.mock.method(globalThis, "fetch", async (_url, options) => {
    methods.push(options.method);
    return new Response(null, { status: 204 });
  });

  assert.equal(
    (await toggleFavorite({ id: 1, isFavorite: true })).status,
    "SUCCESS",
  );
  assert.equal(getFavoritesCount(), 0);
  assert.equal(
    (await toggleFavorite({ id: 1, isFavorite: false })).status,
    "SUCCESS",
  );
  assert.equal(getFavoritesCount(), 1);
  assert.deepEqual(methods, ["DELETE", "PUT"]);
});

test("request failure rolls back the optimistic count", async (context) => {
  authenticate();
  setFavoritesCount(4);
  context.mock.method(
    globalThis,
    "fetch",
    async () => new Response("SERVICE_UNAVAILABLE", { status: 503 }),
  );
  assert.deepEqual(await toggleFavorite({ id: 1, isFavorite: false }), {
    status: "ERROR",
  });
  assert.equal(getFavoritesCount(), 4);
});

test("401 clears the session, count, list and search flags", async (context) => {
  authenticate();
  searchStore.setState({ items: favoritesData().items });
  favoritesStore.setState(favoritesData());
  setFavoritesCount(1);
  context.mock.method(
    globalThis,
    "fetch",
    async () => new Response("UNAUTHORIZED", { status: 401 }),
  );
  assert.equal(
    (await toggleFavorite({ id: 1, isFavorite: true })).status,
    "UNAUTHORIZED",
  );
  assert.equal(getSessionStatus(), "GUEST");
  assert.equal(getFavoritesCount(), 0);
  assert.deepEqual(favoritesStore.getState().items, []);
  assert.equal(searchStore.getState().items[0].isFavorite, false);
});
