import { useSearchStore } from "App/store/useSearchStore";
import { loadShows } from "App/tasks/loadShows";

export async function changePage(page: number) {
  const { searchQuery, currentPage, selectedGenre, error } =
    useSearchStore.getState();

  if (!searchQuery || (page === currentPage && error === null)) return;

  await loadShows({ q: searchQuery, page, genre: selectedGenre ?? undefined });
}
