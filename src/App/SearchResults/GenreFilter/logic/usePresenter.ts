import { selectGenres, selectSelectedGenre } from "App/store/selectors";
import { useSearchStore } from "App/store/useSearchStore";
import { changeGenre } from "./tasks/changeGenre";

export function usePresenter() {
  const genres = useSearchStore(selectGenres);
  const selectedGenre = useSearchStore(selectSelectedGenre);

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
