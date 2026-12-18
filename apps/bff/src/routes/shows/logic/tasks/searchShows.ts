import type {
  SearchShowsParams,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";
import { getShows } from "lib/tvMaze/index.js";
import { paginateShows } from "tasks/paginateShows.js";
import { favoritesStore } from "store/favorites.js";
import type { TaskResult } from "tasks/TaskResult.js";

type SearchShowsResult = TaskResult<
  SearchShowsResponse,
  "INVALID_PARAMS" | "SERVICE_UNAVAILABLE"
>;

export async function searchShows(
  { query, page = 1, size = 3, genre }: SearchShowsParams,
  email: string | null = null,
): Promise<SearchShowsResult> {
  const result = await getShows(query);

  if (result.errorCode) return result;

  const userFavorites = email === null ? undefined : favoritesStore.get(email);
  const shows = result.data.map((show) => ({
    ...show,
    isFavorite: userFavorites?.[show.id] !== undefined,
  }));
  const genres = Array.from(new Set(shows.flatMap((show) => show.genres))).sort(
    (left, right) => left.localeCompare(right),
  );
  const filteredShows = genre
    ? shows.filter((show) => show.genres.includes(genre))
    : shows;
  return {
    data: {
      ...paginateShows(filteredShows, { page, size }),
      genres,
    },
  };
}
