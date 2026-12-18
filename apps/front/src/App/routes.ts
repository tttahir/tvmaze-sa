import type { RouteObject } from "react-router";
import App from "./App";
import { SearchPage } from "./SearchPage/SearchPage";
import { LoginPage } from "./LoginPage/LoginPage";
import { FavoritesPage } from "./FavoritesPage/FavoritesPage";
import { requireSession } from "./logic/requireSession";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: SearchPage },
      { path: "login", Component: LoginPage },
      {
        path: "favorites",
        Component: FavoritesPage,
        middleware: [requireSession],
        HydrateFallback: () => null,
      },
    ],
  },
];
