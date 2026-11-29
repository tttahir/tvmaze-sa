import type { SearchShowsError } from "@tvmaze-sa/types/shows";

export const errorMessages: Record<SearchShowsError, string> = {
  INVALID_QUERY: "Введите название шоу для поиска.",
  INVALID_PARAMS: "Не удалось выполнить поиск. Проверьте параметры запроса.",
  SERVICE_UNAVAILABLE:
    "Не удалось загрузить шоу. Проверьте соединение и повторите поиск.",
};
