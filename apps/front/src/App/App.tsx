import { Header } from "App/Header/Header";
import { SearchPage } from "App/SearchPage/SearchPage";
import { FavoritesPage } from "App/FavoritesPage/FavoritesPage";
import { ToastProvider } from "App/ToastProvider/ToastProvider";
import { CookieCheck } from "./CookieCheck/CookieCheck";
import { Toast } from "uikit/Toast/Toast";
import { usePresenter } from "./logic/usePresenter";
import styles from "./App.module.css";

function App() {
  const { page, setPage } = usePresenter();

  return (
    <ToastProvider>
      <main className={styles.page}>
        <section className={styles.search}>
          <Header setPage={setPage} />
          <CookieCheck />
          {page === "favorites" ? (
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
