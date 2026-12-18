import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import type { SessionError } from "@tvmaze-sa/types/sessions";
import { errorMessages } from "./errorMessages";
import { login } from "./tasks/login";

export function usePresenter() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  // Состояние формы нужно только странице входа, поэтому храним его локально.
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<SessionError | null>(null);
  // Ref позволяет после await проверить, осталась ли страница смонтированной.
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      // Запрос продолжится, но его результат больше не должен менять эту страницу.
      isMounted.current = false;
    };
  }, []);

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
    // При исправлении email убираем ошибку предыдущей попытки входа.
    setError(null);
  }

  function openSearch(options?: { replace?: boolean }) {
    if (pathname === "/") return;
    navigate({ pathname: "/", search }, options);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // Не отправляем форму повторно, пока выполняется запрос входа.
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError(null);
    const loginError = await login(email);
    // Если пользователь уже ушёл, не обновляем стейты и не меняем страницу.
    if (!isMounted.current) return;

    setIsSubmitting(false);
    if (loginError) {
      setError(loginError.errorCode);
      return;
    }
    // После успешного входа открываем поиск.
    openSearch({ replace: true });
  }

  function handleBack() {
    openSearch();
  }

  return {
    email,
    isSubmitting,
    errorMessage: error ? errorMessages[error] : "",
    handleEmailChange,
    handleSubmit,
    handleBack,
  };
}
