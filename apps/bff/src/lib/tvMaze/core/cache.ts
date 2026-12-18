import type { ShowSearchResult, TvMazeShow } from "./types.js";

interface CacheEntry {
  results: ShowSearchResult[];
  cachedAt: number;
}

const CACHE_TTL = 5 * 60 * 1000;
const cache: Partial<Record<string, CacheEntry>> = {};

export function getCachedTvMazeShow(showId: number): TvMazeShow | undefined {
  const now = Date.now();
  for (const entry of Object.values(cache)) {
    if (!entry || now - entry.cachedAt >= CACHE_TTL) continue;
    const result = entry.results.find(({ show }) => show.id === showId);
    if (result) return result.show;
  }
}

export const tvMazeCache = {
  get(query?: string): ShowSearchResult[] | undefined {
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

    return entry.results;
  },
  set(query: string | undefined, results: ShowSearchResult[]) {
    const key =
      query === undefined
        ? "shows"
        : `shows:${query.toString().toLowerCase().trim()}`;
    cache[key] = { results, cachedAt: Date.now() };
  },
};
