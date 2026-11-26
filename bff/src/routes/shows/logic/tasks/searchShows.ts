import type {
  SearchShowsParams,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";
import { loadTvMazeShows } from "./loadTvMazeShows.ts";

export async function searchShows({
  query,
  page = 1,
  size = 3,
  genre,
}: SearchShowsParams): Promise<SearchShowsResponse> {
  const shows = await loadTvMazeShows(query);
  const genres = Array.from(new Set(shows.flatMap((show) => show.genres))).sort(
    (left, right) => left.localeCompare(right),
  );
  const filteredShows = genre
    ? shows.filter((show) => show.genres.includes(genre))
    : shows;
  const totalShows = filteredShows.length;
  const totalPages = Math.ceil(totalShows / size);
  const currentPage = Math.min(page, Math.max(1, totalPages));
  const startIndex = (currentPage - 1) * size;

  return {
    items: filteredShows.slice(startIndex, startIndex + size),
    pagination: {
      page: currentPage,
      size,
      totalElements: totalShows,
      totalPages,
    },
    genres,
  };
}
