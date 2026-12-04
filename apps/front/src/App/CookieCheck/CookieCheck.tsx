import { Button } from "uikit/Button/Button";
import { Message } from "uikit/Message/Message";
import { usePresenter } from "./logic/usePresenter";
import styles from "./CookieCheck.module.css";

export function CookieCheck() {
  const { isLoading, isError, message, handleCheck, handleClear } =
    usePresenter();

  return (
    <section className={styles.panel}>
      <h2 className={styles.title}>Проверка cookie</h2>
      <p className={styles.description}>
        BFF установит HttpOnly-cookie на 5 минут. Проверим, отправит ли браузер
        её обратно с этой страницы.
      </p>
      <div className={styles.actions}>
        <Button disabled={isLoading} onClick={handleCheck}>
          Проверить cookie
        </Button>
        <Button disabled={isLoading} onClick={handleClear}>
          Удалить cookie
        </Button>
      </div>
      <Message type={isError ? "error" : undefined}>{message}</Message>
    </section>
  );
}
