import { selectGenres, selectSelectedGenre } from "App/store/selectors";
import { useSearchStore } from "App/store/useSearchStore";
import { changeGenre } from "./tasks/changeGenre";

export function usePresenter() {
  const genres = useSearchStore(selectGenres);
  const selectedGenre = useSearchStore(selectSelectedGenre);

  return {
    genres: genres.map((genre) => ({
      name: genre,
      isSelected: genre === selectedGenre,
      handleClick: () => changeGenre(genre),
    })),
    isVisible: genres.length > 0,
    isResetSelected: selectedGenre === null,
    handleReset: () => changeGenre(null),
  };
}
