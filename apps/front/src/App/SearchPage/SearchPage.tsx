import { Message } from "uikit/Message/Message";
import { Pagination } from "components/Pagination/Pagination";
import { Filters } from "./Filters/Filters";
import { ShowList } from "components/ShowList/ShowList";
import { usePresenter } from "./logic/usePresenter";
import styles from "./SearchPage.module.css";

export function SearchPage() {
  const {
    isLoading,
    isShowListVisible,
    errorMessage,
    shows,
    statusMessage,
    page,
    totalPages,
    handlePageChange,
  } = usePresenter();

  return (
    <>
      <Filters />
      <div className={styles.results}>
        {statusMessage && <Message>{statusMessage}</Message>}
        {errorMessage && <Message type="error">{errorMessage}</Message>}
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
    </>
  );
}
