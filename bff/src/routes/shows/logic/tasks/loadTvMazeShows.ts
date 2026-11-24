import { searchTvMazeShows } from "api/tvMaze.js";
import type { Show } from "@tvmaze-sa/types/shows";
import { tvMazeCache } from "store/tvMazeCache.js";

export async function loadTvMazeShows(query?: string): Promise<Show[]> {
  const cachedShows = tvMazeCache.get(query);

  if (cachedShows) return cachedShows;

  const results = await searchTvMazeShows(query);
  const shows = results.map(({ show }) => show);
  tvMazeCache.set(query, shows);
  return shows;
}
