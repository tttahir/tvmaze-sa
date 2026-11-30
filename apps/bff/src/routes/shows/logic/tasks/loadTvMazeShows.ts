import { tvMazeApi, type TvMazeShow } from "api/tvMaze.js";
import { tvMazeCache } from "store/tvMazeCache.js";

export async function loadTvMazeShows(query?: string): Promise<TvMazeShow[]> {
  const cachedShows = tvMazeCache.get(query);

  if (cachedShows) return cachedShows;

  const results = await tvMazeApi.searchShows(query);
  const shows = results.map(({ show }) => show);
  tvMazeCache.set(query, shows);
  return shows;
}
