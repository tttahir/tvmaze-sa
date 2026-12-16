import { authenticate } from "./fixtures/client";
import assert from "node:assert/strict";
import test from "node:test";
import React, { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createMemoryRouter, RouterProvider } from "react-router";
import { startSessionRestore } from "store/session/sessionStore";
import { expireSession } from "tasks/expireSession";
import { usePresenter as useHeaderPresenter } from "App/Header/logic/usePresenter";
import { requireSession } from "App/logic/requireSession";

test.beforeEach((context) => {
  // Проверяем клиентские Presenter с текущим снимком стора при серверном рендере.
  context.mock.method(
    React,
    "useSyncExternalStore",
    (_subscribe, getSnapshot) => getSnapshot(),
  );
});

test("direct favorites visit waits for session restoration", async (context) => {
  expireSession();
  startSessionRestore();
  const fetch = context.mock.method(globalThis, "fetch", async () => {
    return new Response("UNAUTHORIZED", { status: 401 });
  });
  const router = createMemoryRouter(
    [{ path: "/login" }, { path: "/favorites", middleware: [requireSession] }],
    { initialEntries: ["/favorites?query=dark"] },
  );
  context.after(() => router.dispose());
  assert.equal(router.state.initialized, false);
  await new Promise<void>((resolve) => {
    const unsubscribe = router.subscribe(({ initialized }) => {
      if (!initialized) return;
      unsubscribe();
      resolve();
    });
  });

  assert.equal(router.state.location.pathname, "/login");
  assert.equal(router.state.location.search, "?query=dark");
  assert.equal(fetch.mock.callCount(), 1);
});

test("header exposes favorites only for an authenticated user", (context) => {
  let presenter!: ReturnType<typeof useHeaderPresenter>;
  function Probe() {
    presenter = useHeaderPresenter();
    return null;
  }
  const router = createMemoryRouter([{ path: "/", Component: Probe }]);
  context.after(() => router.dispose());
  expireSession();
  renderToString(createElement(RouterProvider, { router }));
  assert.equal(presenter.isAuthenticated, false);
  authenticate();
  renderToString(createElement(RouterProvider, { router }));
  assert.equal(presenter.isAuthenticated, true);
  assert.equal(presenter.email, "alice@example.com");
});

test("favorites middleware rechecks access when the route is revalidated", async (context) => {
  const router = createMemoryRouter([
    { path: "/" },
    { path: "/login" },
    { path: "/favorites", middleware: [requireSession] },
  ]);
  context.after(() => router.dispose());

  expireSession();
  await router.navigate("/favorites?query=dark");
  assert.equal(router.state.location.pathname, "/login");
  assert.equal(router.state.location.search, "?query=dark");

  authenticate();
  await router.navigate("/favorites?query=dark");
  assert.equal(router.state.location.pathname, "/favorites");

  expireSession();
  await router.revalidate();
  assert.equal(router.state.location.pathname, "/login");
  assert.equal(router.state.location.search, "?query=dark");
});
