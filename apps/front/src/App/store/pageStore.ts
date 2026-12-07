import { useStore } from "zustand";
import { createStore } from "zustand/vanilla";
import type { Page } from "../types";

interface PageState {
  page: Page;
}

export const pageStore = createStore<PageState>()(() => ({
  page: "SEARCH",
}));

// Текущая страница приложения
const selectPage = (state: PageState): Page => state.page;
export const getPage = (): Page => selectPage(pageStore.getState());
export const usePage = (): Page => useStore(pageStore, selectPage);

export function setPage(page: Page): void {
  pageStore.setState({ page });
}
