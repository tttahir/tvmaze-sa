import { toastManager } from "uikit/Toast/logic/toastManager";

export function dismissFavoriteToast(
  toastId: ReturnType<typeof toastManager.add>,
) {
  toastManager.close(toastId);
}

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

export function showFavoriteErrorToast(showName: string) {
  toastManager.add({
    title: "Не удалось изменить избранное. Попробуйте ещё раз.",
    description: showName,
    type: "ERROR",
  });
}
