import { useRef, useState } from "react";
import { toggleFavorite } from "./tasks/toggleFavorite";
import type { FavoriteToggleProps } from "../types";

export function usePresenter(props: FavoriteToggleProps) {
  const [isConfirmedFavorite, setIsConfirmedFavorite] = useState(
    props.show.isFavorite,
  );
  const [isOptimisticFavorite, setIsOptimisticFavorite] = useState<
    boolean | null
  >(null);
  const hasActiveRequest = useRef(false);
  const isUpdating = isOptimisticFavorite !== null;
  const isFavorite = isOptimisticFavorite ?? isConfirmedFavorite;

  async function handleToggle(isNextFavorite: boolean) {
    if (hasActiveRequest.current) return;
    hasActiveRequest.current = true;

    setIsOptimisticFavorite(isNextFavorite);
    try {
      const result = await toggleFavorite({
        ...props.show,
        isFavorite: !isNextFavorite,
      });
      if (result?.isSuccess) {
        setIsConfirmedFavorite(isNextFavorite);
      }
    } finally {
      hasActiveRequest.current = false;
      setIsOptimisticFavorite(null);
    }
  }

  return {
    isUpdating,
    isFavorite,
    iconWeight: isFavorite ? ("fill" as const) : ("regular" as const),
    handleToggle,
  };
}
