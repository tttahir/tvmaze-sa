import type { Show } from "@tvmaze-sa/types/shows";
import { toastManager } from "uikit/Toast/logic/toastManager";
import { updateFavorite } from "./updateFavorite";

export async function toggleFavorite(show: Show) {
  const toastId = toastManager.add({
    title: show.isFavorite ? "Удалено из избранного" : "Добавлено в избранное",
    description: show.name,
    type: "SUCCESS",
  });
  const result = await updateFavorite(show);

  if (!result?.isSuccess) {
    toastManager.close(toastId);
    toastManager.add({
      title: "Не удалось изменить избранное. Попробуйте ещё раз.",
      description: show.name,
      type: "ERROR",
    });
  }

  return result;
}
