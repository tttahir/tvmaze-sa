import type {
  SearchShowsParams,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";
import { loadTvMazeShows } from "./loadTvMazeShows.ts";

export async function searchShows({
  q,
  page = 1,
  pageSize = 3,
  genre,
}: SearchShowsParams): Promise<SearchShowsResponse> {
  const shows = await loadTvMazeShows(q);
  const genres = Array.from(new Set(shows.flatMap((show) => show.genres))).sort(
    (left, right) => left.localeCompare(right),
  );
  const filteredShows = genre
    ? shows.filter((show) => show.genres.includes(genre))
    : shows;
  const totalShows = filteredShows.length;
  const totalPages = Math.ceil(totalShows / pageSize);
  const currentPage = Math.min(page, Math.max(1, totalPages));
  const startIndex = (currentPage - 1) * pageSize;

  return {
    items: filteredShows.slice(startIndex, startIndex + pageSize),
    pagination: {
      page: currentPage,
      size: pageSize,
      totalElements: totalShows,
      totalPages,
    },
    genres,
  };
}
