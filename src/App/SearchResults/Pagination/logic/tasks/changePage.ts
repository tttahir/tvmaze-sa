import { useSearchStore } from "App/store/useSearchStore";
import { loadShows } from "App/tasks/loadShows";

export async function changePage(newPage: number) {
  const { query, page, genre, error } = useSearchStore.getState();

  if (!query || (newPage === page && error === null)) return;

  await loadShows({
    query,
    page: newPage,
    genre: genre ?? undefined,
  });
}
