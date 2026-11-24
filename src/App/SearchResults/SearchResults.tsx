import { ShowCard } from "App/SearchResults/ShowCard/ShowCard";
import { Pagination } from "./Pagination/Pagination";
import { GenreFilter } from "./GenreFilter/GenreFilter";
import { usePresenter } from "./logic/usePresenter";
import styles from "./SearchResults.module.css";

export function SearchResults() {
  const { isLoading, errorMessage, shows, statusMessage } = usePresenter();

  return (
    <div id="search-results" className={styles.results} aria-busy={isLoading}>
      <GenreFilter />
      {statusMessage && (
        <p className={styles.message} role="status">
          {statusMessage}
        </p>
      )}
      {errorMessage && (
        <p className={styles.error} role="alert">
          {errorMessage}
        </p>
      )}
      {shows.length > 0 && (
        <section className={styles.list} aria-label="Найденные шоу">
          {shows.map((show) => (
            <ShowCard key={show.id} show={show} />
          ))}
        </section>
      )}
      <Pagination />
    </div>
  );
}
