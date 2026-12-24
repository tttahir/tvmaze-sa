import type { SearchShowsError } from "@tvmaze-sa/types/shows";

export function getStatusMessage(
  isLoading: boolean,
  hasSearched: boolean,
  error: SearchShowsError | null,
  totalShows: number,
  hasShows: boolean,
) {
  if (!isLoading && hasSearched && error === null) {
    if (hasShows) return `Найдено шоу: ${totalShows}`;

    return totalShows === 0
      ? "Ничего не найдено. Попробуйте другое название."
      : "Ничего не найдено.";
  }

  return "";
}
