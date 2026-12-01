import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  readQueryFromUrl,
  writeQueryToUrl,
} from "App/SearchPage/logic/queryUrl";
import { useSearch } from "./useSearch";

export function usePresenter() {
  const [query, setQuery] = useState(readQueryFromUrl);
  const inputRef = useRef<HTMLInputElement>(null);
  const { search, flushSearch } = useSearch();

  function updateQuery(value: string) {
    setQuery(value);
    writeQueryToUrl(value);
    search(value);
  }

  function handleQueryChange(event: ChangeEvent<HTMLInputElement>) {
    updateQuery(event.target.value);
  }

  function handleClearQuery() {
    updateQuery("");
    flushSearch();
    inputRef.current?.focus();
  }

  return {
    query,
    hasQuery: query.length > 0,
    inputRef,
    handleQueryChange,
    handleClearQuery,
  };
}
