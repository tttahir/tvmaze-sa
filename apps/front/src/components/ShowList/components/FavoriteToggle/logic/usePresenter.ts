import { useState } from "react";
import { getSessionStatus } from "store/session/sessionStore";
import { setPage } from "App/store/pageStore";
import { toggleFavorite } from "./tasks/toggleFavorite";
import {
  showFavoriteSuccessToast,
  showFavoriteErrorToast,
  dismissFavoriteToast,
} from "./favoriteToasts";
import type { FavoriteToggleProps } from "../types";

export function usePresenter(props: FavoriteToggleProps) {
  // Состояние избранного намеренно контролируется локальным стейтом.
  // Синхронизация с сервером происходит через результат запроса: при успехе
  // подтверждаем новое значение, при ошибке откатываем оптимистичное.
  const [isConfirmedFavorite, setIsConfirmedFavorite] = useState(
    props.show.isFavorite,
  );
  const [isOptimisticFavorite, setIsOptimisticFavorite] = useState<
    boolean | null
  >(null);
  const isUpdating = isOptimisticFavorite !== null;
  const isFavorite = isOptimisticFavorite ?? isConfirmedFavorite;

  async function handleToggle(isNextFavorite: boolean) {
    // По решению проекта проверка авторизации здесь допустима и остаётся в Presenter,
    // чтобы открыть вход до оптимистичного обновления и показа успешного тоста.
    if (getSessionStatus() !== "AUTHENTICATED") {
      setPage("LOGIN");
      return;
    }

    setIsOptimisticFavorite(isNextFavorite);
    try {
      const toastId = showFavoriteSuccessToast(props.show.name, isNextFavorite);
      const result = await toggleFavorite({
        id: props.show.id,
        isFavorite: !isNextFavorite,
      });
      if (result.status === "SUCCESS") {
        setIsConfirmedFavorite(isNextFavorite);
      } else if (result.status === "UNAUTHORIZED") {
        dismissFavoriteToast(toastId);
        setPage("LOGIN");
      } else if (result.status === "ERROR") {
        dismissFavoriteToast(toastId);
        showFavoriteErrorToast(props.show.name);
      }
    } finally {
      setIsOptimisticFavorite(null);
    }
  }

  return {
    isDisabled: isUpdating,
    isFavorite,
    iconWeight: isFavorite ? ("fill" as const) : ("regular" as const),
    handleToggle,
  };
}
