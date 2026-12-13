import { Header } from "App/Header/Header";
import { SearchPage } from "App/SearchPage/SearchPage";
import { FavoritesPage } from "App/FavoritesPage/FavoritesPage";
import { LoginPage } from "./LoginPage/LoginPage";
import { ToastProvider } from "App/ToastProvider/ToastProvider";
import { Toast } from "uikit/Toast/Toast";
import { usePresenter } from "./logic/usePresenter";
import { ServerMessageListener } from "./ServerMessageListener/ServerMessageListener";
import styles from "./App.module.css";

function App() {
  const { page, setPage } = usePresenter();

  return (
    <ToastProvider>
      <ServerMessageListener />
      <main className={styles.page}>
        <section className={styles.search}>
          <Header setPage={setPage} />
          {page === "LOGIN" ? (
            <LoginPage setPage={setPage} />
          ) : page === "FAVORITES" ? (
            <FavoritesPage setPage={setPage} />
          ) : (
            <SearchPage />
          )}
        </section>
      </main>
      <Toast />
    </ToastProvider>
  );
}

export default App;
