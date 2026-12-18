import { authenticate, deferred, favoritesData } from "./fixtures/client";
import assert from "node:assert/strict";
import test from "node:test";
import { getSessionStatus } from "store/sessionStore";
import { getFavoritesCount } from "store/favoritesCountStore";
import { favoritesStore } from "App/FavoritesPage/store/favoritesStore";
import { resetFavoritesStore } from "App/FavoritesPage/store/writes";
import { loadFavoritesPage } from "App/FavoritesPage/logic/tasks/loadFavoritesPage";
import { expireSession } from "tasks/expireSession";

test.beforeEach(() => {
  authenticate();
  resetFavoritesStore();
});

test("loads the first page and ignores duplicate calls while loading", async (context) => {
  const response = deferred<Response>();
  const fetch = context.mock.method(
    globalThis,
    "fetch",
    () => response.promise,
  );

  const request = loadFavoritesPage();
  assert.equal(favoritesStore.getState().status, "LOADING");
  await loadFavoritesPage();
  assert.equal(fetch.mock.callCount(), 1);

  const data = favoritesData();
  response.resolve(Response.json(data));
  await request;
  assert.deepEqual(favoritesStore.getState(), {
    ...data,
    status: "READY",
    error: null,
  });
  assert.equal(getFavoritesCount(), data.pagination.totalElements);
});

test("can retry a failed request and load another page", async (context) => {
  const fetch = context.mock.method(globalThis, "fetch", async () => {
    throw new Error("Network failure");
  });
  await loadFavoritesPage();
  assert.equal(favoritesStore.getState().status, "ERROR");
  assert.equal(favoritesStore.getState().error, "SERVICE_UNAVAILABLE");

  const data = favoritesData(2, 4);
  data.pagination = { ...data.pagination, page: 2, totalPages: 2 };
  fetch.mock.mockImplementation(async () => Response.json(data));
  await loadFavoritesPage(2);
  assert.equal(fetch.mock.callCount(), 2);
  assert.equal(
    new URL(String(fetch.mock.calls[1].arguments[0])).searchParams.get("page"),
    "2",
  );
  assert.deepEqual(favoritesStore.getState(), {
    ...data,
    status: "READY",
    error: null,
  });
});

test("does not start loading for guests", async (context) => {
  expireSession();
  const fetch = context.mock.method(globalThis, "fetch");
  await loadFavoritesPage();
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(favoritesStore.getState().status, "IDLE");
});

test("an unauthorized response clears the session and favorites", async (context) => {
  favoritesStore.setState({ ...favoritesData(), status: "READY" });
  context.mock.method(
    globalThis,
    "fetch",
    async () => new Response("UNAUTHORIZED", { status: 401 }),
  );
  await loadFavoritesPage();
  assert.equal(getSessionStatus(), "GUEST");
  assert.equal(getFavoritesCount(), 0);
  assert.deepEqual(favoritesStore.getState().items, []);
  assert.equal(favoritesStore.getState().status, "IDLE");
});
