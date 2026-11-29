import {
  useSearchStoreGenres,
  useSearchStoreSelectedGenre,
} from "App/store/useSearchStore";
import { changeGenre } from "./tasks/changeGenre";

export function usePresenter() {
  const genres = useSearchStoreGenres();
  const selectedGenre = useSearchStoreSelectedGenre();

  function handleValueChange(values: string[]) {
    return changeGenre(values[0] ?? null);
  }

  function handleReset() {
    return changeGenre(null);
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
