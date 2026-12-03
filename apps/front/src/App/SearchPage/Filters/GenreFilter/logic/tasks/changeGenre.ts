import {
  getSearchStoreQuery,
  getSearchStoreSelectedGenre,
  getSearchStoreError,
} from "App/SearchPage/store/reads";
import { loadShows } from "App/SearchPage/tasks/loadShows";

export async function changeGenre(newGenre: string | null) {
  const query = getSearchStoreQuery();
  const genre = getSearchStoreSelectedGenre();
  const error = getSearchStoreError();

  if (!query || (newGenre === genre && error === null)) return;

  await loadShows({ query, page: 1, genre: newGenre ?? undefined });
}
