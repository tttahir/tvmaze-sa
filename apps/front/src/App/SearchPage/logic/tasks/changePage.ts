import {
  getSearchStoreQuery,
  getSearchStoreCurrentPage,
  getSearchStoreSelectedGenre,
  getSearchStoreError,
} from "App/SearchPage/store/reads";
import { loadShows } from "App/SearchPage/tasks/loadShows";

export async function changePage(newPage: number) {
  const query = getSearchStoreQuery();
  const page = getSearchStoreCurrentPage();
  const genre = getSearchStoreSelectedGenre();
  const error = getSearchStoreError();

  if (!query || (newPage === page && error === null)) return;

  await loadShows({
    query,
    page: newPage,
    genre: genre ?? undefined,
  });
}
