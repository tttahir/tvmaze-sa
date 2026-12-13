import { ShowList } from "components/ShowList/ShowList";
import { Pagination } from "components/Pagination/Pagination";
import { Message } from "uikit/Message/Message";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { usePresenter } from "./logic/usePresenter";
import type { FavoritesPageProps } from "./types";
import styles from "./FavoritesPage.module.css";

export function FavoritesPage(props: FavoritesPageProps) {
  const {
    shows,
    page,
    totalPages,
    status,
    isLoading,
    isShowListVisible,
    error,
    statusMessage,
    handlePageChange,
    handleHomeClick,
  } = usePresenter(props);

  return (
    <div className={styles.results}>
      <Breadcrumbs currentPageLabel="Избранное" onHomeClick={handleHomeClick} />
      <h1 className={styles.title}>Избранные шоу</h1>
      {statusMessage && <Message>{statusMessage}</Message>}
      {status === "ERROR" && <Message type="error">{error}</Message>}
      {isShowListVisible && <ShowList shows={shows} isLoading={isLoading} />}
      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
