import type { CatalogShow } from "types/shows.js";

interface CacheEntry {
  shows: CatalogShow[];
  cachedAt: number;
}

const CACHE_TTL = 5 * 60 * 1000;
const cache: Partial<Record<string, CacheEntry>> = {};

export function getCachedTvMazeShow(showId: number): CatalogShow | undefined {
  const now = Date.now();
  for (const entry of Object.values(cache)) {
    if (!entry || now - entry.cachedAt >= CACHE_TTL) continue;
    const show = entry.shows.find((show) => show.id === showId);
    if (show) return show;
  }
}

export const tvMazeCache = {
  get(query?: string): CatalogShow[] | undefined {
    const key =
      query === undefined
        ? "shows"
        : `shows:${query.toString().toLowerCase().trim()}`;
    const entry = cache[key];

    if (!entry) return;

    if (Date.now() - entry.cachedAt >= CACHE_TTL) {
      delete cache[key];
      return;
    }

    return entry.shows;
  },
  set(query: string | undefined, shows: CatalogShow[]) {
    const key =
      query === undefined
        ? "shows"
        : `shows:${query.toString().toLowerCase().trim()}`;
    cache[key] = { shows, cachedAt: Date.now() };
  },
};
