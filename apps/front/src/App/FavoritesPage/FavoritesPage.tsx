import { Message } from "uikit/Message/Message";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { Pagination } from "../components/Pagination/Pagination";
import { ShowList } from "../components/ShowList/ShowList";
import { usePresenter } from "./logic/usePresenter";
import styles from "./FavoritesPage.module.css";

export function FavoritesPage() {
  const {
    shows,
    page,
    totalPages,
    isLoading,
    isShowListVisible,
    isPaginationVisible,
    errorMessage,
    statusMessage,
    handlePageChange,
    handleHomeClick,
  } = usePresenter();

  return (
    <div className={styles.results}>
      <Breadcrumbs currentPageLabel="Избранное" onHomeClick={handleHomeClick} />
      <h1 className={styles.title}>Избранные шоу</h1>
      {statusMessage && <Message>{statusMessage}</Message>}
      {errorMessage && <Message type="error">{errorMessage}</Message>}
      {isShowListVisible && <ShowList shows={shows} isLoading={isLoading} />}
      {isPaginationVisible && (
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
