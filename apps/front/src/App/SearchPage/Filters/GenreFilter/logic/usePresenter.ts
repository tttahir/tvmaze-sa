import { useSearchParams } from "react-router";
import { useSearchStoreGenres } from "App/SearchPage/store";
import {
  buildSearchParams,
  readSearchParams,
} from "App/SearchPage/logic/queryUrl";
import { loadShows } from "App/SearchPage/logic/tasks/loadShows";

export function usePresenter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const genres = useSearchStoreGenres();
  const selectedGenre = searchParams.get("genre");

  function updateGenre(genre: string | null) {
    const { params } = buildSearchParams(searchParams, { genre });
    setSearchParams(params, { replace: true });
    loadShows(readSearchParams(params));
  }

  function handleValueChange(values: string[]) {
    return updateGenre(values[0] ?? null);
  }

  function handleReset() {
    return updateGenre(null);
  }

  return {
    genres,
    isVisible: genres.length > 0,
    hasSelectedGenre: selectedGenre !== null,
    selectedValues: selectedGenre === null ? [] : [selectedGenre],
    handleValueChange,
    handleReset,
  };
}
