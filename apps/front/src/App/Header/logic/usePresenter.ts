import { useFavoritesCount } from "store/favoritesCountStore";
import type { HeaderProps } from "../types";

export function usePresenter(props: HeaderProps) {
  const favoriteCount = useFavoritesCount();

  function handleClick() {
    props.setPage("favorites");
  }

  return { favoriteCount, handleClick };
}
