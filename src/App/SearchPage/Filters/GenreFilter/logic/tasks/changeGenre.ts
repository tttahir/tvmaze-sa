import { useSearchStore } from "App/store/useSearchStore";
import { loadShows } from "App/tasks/loadShows";

export async function changeGenre(newGenre: string | null) {
  const { query, genre, error } = useSearchStore.getState();

  if (!query || (newGenre === genre && error === null)) return;

  await loadShows({ query, page: 1, genre: newGenre ?? undefined });
}
