import type { Show, SearchShowsParams } from "@tvmaze-sa/types/shows";

export function paginateShows(
  shows: Show[],
  { page = 1, size = 3 }: Pick<SearchShowsParams, "page" | "size">,
) {
  const totalElements = shows.length;
  const totalPages = Math.ceil(totalElements / size);
  const startIndex = (page - 1) * size;

  return {
    items: shows.slice(startIndex, startIndex + size),
    pagination: { page, size, totalElements, totalPages },
  };
}
