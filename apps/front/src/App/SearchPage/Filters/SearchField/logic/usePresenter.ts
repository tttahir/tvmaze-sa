import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useSearchParams } from "react-router";
import {
  buildSearchParams,
  readSearchParams,
} from "App/SearchPage/logic/queryUrl";
import { useSearch } from "./useSearch";

export function usePresenter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("query") ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  const { search, flushSearch } = useSearch();

  function updateQuery(value: string) {
    const { params, isNewQuery } = buildSearchParams(searchParams, {
      query: value,
    });

    setQuery(value);
    setSearchParams(params, { replace: true });
    if (isNewQuery) {
      search(readSearchParams(params));
    }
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
