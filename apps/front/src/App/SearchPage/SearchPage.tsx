import { Message } from "uikit/Message/Message";
import { Pagination } from "../components/Pagination/Pagination";
import { ShowList } from "../components/ShowList/ShowList";
import { Filters } from "./Filters/Filters";
import { usePresenter } from "./logic/usePresenter";
import styles from "./SearchPage.module.css";

export function SearchPage() {
  const {
    isLoading,
    isShowListVisible,
    isPaginationVisible,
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
        {isPaginationVisible && (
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
