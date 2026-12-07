import { Input } from "uikit/Input/Input";
import { Button } from "uikit/Button/Button";
import { Message } from "uikit/Message/Message";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { usePresenter } from "./logic/usePresenter";
import type { LoginPageProps } from "./types";
import styles from "./LoginPage.module.css";

export function LoginPage(props: LoginPageProps) {
  const {
    email,
    isSubmitting,
    errorMessage,
    handleEmailChange,
    handleSubmit,
    handleBack,
  } = usePresenter(props);

  return (
    <div className={styles.page}>
      <Breadcrumbs currentPageLabel="Вход" onHomeClick={handleBack} />
      <section className={styles.card}>
        <h1 className={styles.title}>Вход</h1>
        <Message>Введите email, чтобы войти в аккаунт.</Message>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field} htmlFor="login-email">
            Email
            <Input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              autoFocus
              value={email}
              onChange={handleEmailChange}
              disabled={isSubmitting}
              placeholder="you@example.com"
            />
          </label>
          {errorMessage && <Message type="error">{errorMessage}</Message>}
          <Button
            className={styles.submit}
            type="submit"
            loading={isSubmitting}
          >
            Войти
          </Button>
          <Button onClick={handleBack} disabled={isSubmitting}>
            На главную
          </Button>
        </form>
      </section>
    </div>
  );
}
