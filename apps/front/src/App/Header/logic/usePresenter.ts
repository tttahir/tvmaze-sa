import { useFavoritesStoreFavoriteCount } from "store/favoritesStore";
import type { HeaderProps } from "../types";

export function usePresenter(props: HeaderProps) {
  const favoriteCount = useFavoritesStoreFavoriteCount();

  function handleClick() {
    props.setPage("favorites");
  }

  return { favoriteCount, handleClick };
}
