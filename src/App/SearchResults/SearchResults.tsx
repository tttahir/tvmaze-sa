import { Message } from "uikit/Message/Message";
import { Pagination } from "./Pagination/Pagination";
import { GenreFilter } from "./GenreFilter/GenreFilter";
import { ShowList } from "./ShowList/ShowList";
import { usePresenter } from "./logic/usePresenter";
import styles from "./SearchResults.module.css";

export function SearchResults() {
  const { isLoading, errorMessage, shows, statusMessage } = usePresenter();

  return (
    <div id="search-results" className={styles.results} aria-busy={isLoading}>
      <GenreFilter />
      {statusMessage && <Message>{statusMessage}</Message>}
      {errorMessage && <Message type="error">{errorMessage}</Message>}
      {shows.length > 0 && <ShowList shows={shows} />}
      <Pagination />
    </div>
  );
}
