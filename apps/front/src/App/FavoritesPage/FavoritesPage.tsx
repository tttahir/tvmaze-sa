import { ShowList } from "App/components/ShowList/ShowList";
import { Pagination } from "App/components/Pagination/Pagination";
import { Message } from "uikit/Message/Message";
import { Breadcrumbs } from "./Breadcrumbs/Breadcrumbs";
import { usePresenter } from "./logic/usePresenter";
import type { FavoritesPageProps } from "./types";
import styles from "./FavoritesPage.module.css";

export function FavoritesPage(props: FavoritesPageProps) {
  const {
    shows,
    page,
    totalPages,
    status,
    error,
    statusMessage,
    handlePageChange,
    handleHomeClick,
  } = usePresenter(props);

  return (
    <div className={styles.results}>
      <Breadcrumbs onHomeClick={handleHomeClick} />
      <h1 className={styles.title}>Избранные шоу</h1>
      {statusMessage && <Message>{statusMessage}</Message>}
      {status === "error" && <Message type="error">{error}</Message>}
      {shows.length > 0 && <ShowList shows={shows} />}
      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={status === "load"}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
