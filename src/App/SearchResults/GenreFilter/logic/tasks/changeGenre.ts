import { useSearchStore } from "App/store/useSearchStore";
import { loadShows } from "App/tasks/loadShows";

export async function changeGenre(genre: string | null) {
  const { searchQuery, selectedGenre, hasError } = useSearchStore.getState();

  if (!searchQuery || (genre === selectedGenre && !hasError)) return;

  await loadShows({ q: searchQuery, page: 1, genre: genre ?? undefined });
}
