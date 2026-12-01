import { Button } from "uikit/Button/Button";
import { usePresenter } from "./logic/usePresenter";
import type { PaginationProps } from "./types";
import styles from "./Pagination.module.css";

export function Pagination(props: PaginationProps) {
  const { pages, isFirstPage, isLastPage, handlePreviousPage, handleNextPage } =
    usePresenter(props);

  return (
    <nav className={styles.pagination}>
      <Button
        onClick={handlePreviousPage}
        disabled={isFirstPage || props.isLoading}
      >
        Назад
      </Button>
      {pages.map((page) => (
        <Button
          key={page.number}
          onClick={page.handleClick}
          disabled={props.isLoading}
          className={page.isCurrent ? styles.currentPage : undefined}
        >
          {page.number}
        </Button>
      ))}
      <Button onClick={handleNextPage} disabled={isLastPage || props.isLoading}>
        Вперёд
      </Button>
    </nav>
  );
}
