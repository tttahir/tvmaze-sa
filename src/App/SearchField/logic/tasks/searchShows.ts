import { useSearchStore } from "App/store/useSearchStore";
import { loadShows } from "App/tasks/loadShows";

export async function searchShows(showName: string) {
  const query = showName.trim();
  const { searchQuery, hasSearched, error } = useSearchStore.getState();

  if (hasSearched && error === null && query === searchQuery) return;

  await loadShows({ q: query });
}
