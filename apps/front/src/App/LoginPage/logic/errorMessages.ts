import type { SessionError } from "@tvmaze-sa/types/sessions";

export const errorMessages: Record<SessionError, string> = {
  INVALID_PARAMS: "Введите корректный email.",
  UNAUTHORIZED: "Сессия недействительна. Попробуйте войти снова.",
  SERVICE_UNAVAILABLE: "Не удалось войти. Попробуйте ещё раз.",
};
