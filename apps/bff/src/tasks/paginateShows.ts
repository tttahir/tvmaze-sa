import type { Show, SearchShowsParams } from "@tvmaze-sa/types/shows";

// TODO: в последующих уроках перенести в соотв папку, тк это не таска
export function paginateShows(
  shows: Show[],
  { page = 1, size = 3 }: Pick<SearchShowsParams, "page" | "size">,
) {
  const totalElements = shows.length;
  const totalPages = Math.ceil(totalElements / size);
  const currentPage = Math.min(page, Math.max(1, totalPages));
  const startIndex = (currentPage - 1) * size;

  return {
    items: shows.slice(startIndex, startIndex + size),
    pagination: { page: currentPage, size, totalElements, totalPages },
  };
}
