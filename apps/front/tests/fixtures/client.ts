import type { Show } from "@tvmaze-sa/types/shows";
import { setAuthenticatedSession } from "store/session/sessionStore";
import { resetClientFavorites } from "tasks/resetClientFavorites";

Object.defineProperty(globalThis, "window", {
  value: { location: { origin: "http://client.test" } },
  configurable: true,
});

export function authenticate(email = "alice@example.com") {
  setAuthenticatedSession({ email });
  resetClientFavorites();
}

export function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((complete) => {
    resolve = complete;
  });
  return { promise, resolve };
}

export function makeShow(id = 1, isFavorite = false): Show {
  return {
    id,
    isFavorite,
    url: `https://example.com/shows/${id}`,
    name: `Show ${id}`,
    type: "Scripted",
    language: "English",
    genres: [],
    status: "Running",
    runtime: null,
    averageRuntime: null,
    premiered: null,
    ended: null,
    officialSite: null,
    schedule: { time: "", days: [] },
    rating: { average: null },
    weight: 0,
    network: null,
    webChannel: null,
    dvdCountry: null,
    externals: { tvrage: null, thetvdb: null, imdb: null },
    image: null,
    summary: null,
    updated: 0,
    _links: { self: { href: `https://example.com/shows/${id}` } },
  };
}

export function favoritesData(id = 1, totalElements = 1) {
  return {
    items: [makeShow(id, true)],
    pagination: { page: 1, size: 3, totalElements, totalPages: 1 },
  };
}
