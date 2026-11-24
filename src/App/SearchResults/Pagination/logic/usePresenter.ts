import { selectCurrentPage, selectTotalPages } from "App/store/selectors";
import { useSearchStore } from "App/store/useSearchStore";
import { changePage } from "./tasks/changePage";

export function usePresenter() {
  const currentPage = useSearchStore(selectCurrentPage);
  const totalPages = useSearchStore(selectTotalPages);
  const pages = Array.from({ length: totalPages }, (_, index) => {
    const page = index + 1;

    return {
      number: page,
      isCurrent: page === currentPage,
      label: `Страница ${page}`,
      handleClick: () => changePage(page),
    };
  });

  function handlePreviousPage() {
    changePage(Math.max(1, currentPage - 1));
  }

  function handleNextPage() {
    changePage(Math.min(totalPages, currentPage + 1));
  }

  return {
    pages,
    isVisible: totalPages > 1,
    isFirstPage: currentPage === 1,
    isLastPage: currentPage === totalPages,
    handlePreviousPage,
    handleNextPage,
  };
}
