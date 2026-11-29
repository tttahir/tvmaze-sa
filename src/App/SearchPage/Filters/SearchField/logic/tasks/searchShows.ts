import { useSearchStore } from "App/store/useSearchStore";
import { loadShows } from "App/tasks/loadShows";

export async function searchShows(showName: string) {
  const searchQuery = showName.trim();
  const { query, hasSearched, error } = useSearchStore.getState();

  if (hasSearched && error === null && searchQuery === query) return;

  await loadShows({ query: searchQuery });
}
