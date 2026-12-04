import { useState } from "react";
import { checkCookie } from "./tasks/checkCookie";
import { clearCookie } from "./tasks/clearCookie";

const messages = {
  IDLE: "Запустите проверку на HTTPS-версии сайта в нужном браузере.",
  CHECKING: "BFF устанавливает cookie и проверяет её в следующем запросе…",
  CLEARING: "Удаляем тестовую cookie и проверяем результат…",
  SUCCESS:
    "Cookie работает: браузер принял новую HttpOnly-cookie от BFF и вернул её обратно.",
  BLOCKED:
    "Новая cookie не вернулась в BFF. Проверьте блокировку сторонних cookies в браузере.",
  CLEARED: "BFF не получает тестовую cookie после сброса.",
  CLEAR_FAILED:
    "После удаления BFF всё ещё получает cookie. Проверьте настройки браузера.",
  ERROR:
    "Не удалось выполнить запрос. Проверьте доступность BFF, HTTPS и CORS в Network.",
} as const;

export function usePresenter() {
  const [status, setStatus] = useState<keyof typeof messages>("IDLE");
  const isLoading = status === "CHECKING" || status === "CLEARING";

  async function handleCheck() {
    if (isLoading) return;
    setStatus("CHECKING");
    setStatus(await checkCookie());
  }

  async function handleClear() {
    if (isLoading) return;
    setStatus("CLEARING");
    setStatus(await clearCookie());
  }

  return {
    isLoading,
    isError: ["BLOCKED", "CLEAR_FAILED", "ERROR"].includes(status),
    message: messages[status],
    handleCheck,
    handleClear,
  };
}
