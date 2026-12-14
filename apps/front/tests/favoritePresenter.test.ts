import { authenticate, makeShow } from "./fixtures/client";
import assert from "node:assert/strict";
import test from "node:test";
import React, { createElement } from "react";
import { renderToString } from "react-dom/server";
import { getFavoritesCount } from "store/favoritesCountStore";
import { expireSession } from "tasks/expireSession";
import { usePresenter as useFavoritePresenter } from "components/ShowList/ShowListItem/FavoriteToggle/logic/usePresenter";
import { usePresenter as useHeaderPresenter } from "App/Header/logic/usePresenter";
import { usePresenter as useAppPresenter } from "App/logic/usePresenter";
import { getPage, setPage } from "App/store/pageStore";

test.beforeEach((context) => {
  // Проверяем клиентские Presenter с текущим снимком стора при серверном рендере.
  context.mock.method(
    React,
    "useSyncExternalStore",
    (_subscribe, getSnapshot) => getSnapshot(),
  );
});

test("guest like opens login without a request or optimistic changes", async (context) => {
  expireSession();
  setPage("SEARCH");
  const fetch = context.mock.method(globalThis, "fetch");
  let presenter!: ReturnType<typeof useFavoritePresenter>;
  let appPresenter!: ReturnType<typeof useAppPresenter>;
  function Probe() {
    presenter = useFavoritePresenter({ show: makeShow() });
    appPresenter = useAppPresenter();
    return null;
  }
  renderToString(createElement(Probe));
  assert.equal(presenter.isDisabled, false);
  assert.equal(presenter.isFavorite, false);
  assert.equal(appPresenter.page, "SEARCH");
  await presenter.handleToggle(true);
  assert.equal(getPage(), "LOGIN");
  renderToString(createElement(Probe));
  assert.equal(appPresenter.page, "LOGIN");
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(getFavoritesCount(), 0);
});

test("header exposes favorites only for an authenticated user", () => {
  let presenter!: ReturnType<typeof useHeaderPresenter>;
  function Probe() {
    presenter = useHeaderPresenter({ setPage: () => {} });
    return null;
  }
  expireSession();
  renderToString(createElement(Probe));
  assert.equal(presenter.isAuthenticated, false);
  authenticate();
  renderToString(createElement(Probe));
  assert.equal(presenter.isAuthenticated, true);
  assert.equal(presenter.email, "alice@example.com");
});

test("App guards favorites when the page is set through the store", () => {
  let presenter!: ReturnType<typeof useAppPresenter>;
  function Probe() {
    presenter = useAppPresenter();
    return null;
  }
  expireSession();
  setPage("FAVORITES");
  renderToString(createElement(Probe));
  assert.equal(presenter.page, "LOGIN");
  authenticate();
  renderToString(createElement(Probe));
  assert.equal(presenter.page, "FAVORITES");
});
