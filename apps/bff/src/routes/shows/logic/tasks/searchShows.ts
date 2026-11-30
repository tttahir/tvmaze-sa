import type {
  SearchShowsParams,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";
import { loadTvMazeShows } from "./loadTvMazeShows.ts";
import { paginateShows } from "tasks/paginateShows.js";
import { favoritesStore } from "store/favorites.js";

export async function searchShows({
  query,
  page = 1,
  size = 3,
  genre,
}: SearchShowsParams): Promise<SearchShowsResponse> {
  const shows = (await loadTvMazeShows(query)).map((show) => ({
    ...show,
    isFavorite: favoritesStore.get(show.id) !== undefined,
  }));
  const genres = Array.from(new Set(shows.flatMap((show) => show.genres))).sort(
    (left, right) => left.localeCompare(right),
  );
  const filteredShows = genre
    ? shows.filter((show) => show.genres.includes(genre))
    : shows;
  return {
    ...paginateShows(filteredShows, { page, size }),
    genres,
  };
}
