import { toastManager } from "uikit/Toast/logic/toastManager";

export function showFavoriteSuccessToast(
  showName: string,
  isFavorite: boolean,
) {
  return toastManager.add({
    title: isFavorite ? "Добавлено в избранное" : "Удалено из избранного",
    description: showName,
    type: "SUCCESS",
  });
}

export function showFavoriteErrorToast(
  toastId: ReturnType<typeof toastManager.add>,
  showName: string,
) {
  toastManager.close(toastId);
  toastManager.add({
    title: "Не удалось изменить избранное. Попробуйте ещё раз.",
    description: showName,
    type: "ERROR",
  });
}
