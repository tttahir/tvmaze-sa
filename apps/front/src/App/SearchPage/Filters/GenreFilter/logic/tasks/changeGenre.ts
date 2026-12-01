import {
  getSearchStoreQuery,
  getSearchStoreSelectedGenre,
  getSearchStoreError,
} from "store/searchStore";
import { loadShows } from "tasks/loadShows";

export async function changeGenre(newGenre: string | null) {
  const query = getSearchStoreQuery();
  const genre = getSearchStoreSelectedGenre();
  const error = getSearchStoreError();

  if (!query || (newGenre === genre && error === null)) return;

  await loadShows({ query, page: 1, genre: newGenre ?? undefined });
}
