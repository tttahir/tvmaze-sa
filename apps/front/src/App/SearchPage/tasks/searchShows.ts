import {
  getSearchStoreQuery,
  getSearchStoreCurrentPage,
  getSearchStoreSelectedGenre,
} from "App/SearchPage/store/reads";
import { loadShows } from "App/SearchPage/tasks/loadShows";

export async function searchShows(showName: string) {
  const searchQuery = showName.trim();
  const query = getSearchStoreQuery();
  const page = getSearchStoreCurrentPage();
  const genre = getSearchStoreSelectedGenre();
  const isSameQuery = searchQuery === query;

  await loadShows({
    query: searchQuery,
    page: isSameQuery ? page : 1,
    genre: isSameQuery ? (genre ?? undefined) : undefined,
  });
}
