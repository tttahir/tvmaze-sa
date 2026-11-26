import type { Request } from "express";
import type { SearchShowsParams } from "@tvmaze-sa/types/shows";

export class SearchParamsError extends Error {}

function parsePositiveInteger(value: unknown, fallback: number): number {
  if (value === undefined) return fallback;

  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    throw new SearchParamsError("page and size must be positive integers");
  }

  const number = Number(value);

  if (!Number.isSafeInteger(number) || number < 1) {
    throw new SearchParamsError("page and size must be positive integers");
  }

  return number;
}

export function parseSearchParams(
  searchParams: Request["query"],
): SearchShowsParams {
  const { query, genre } = searchParams;

  if (genre !== undefined && (typeof genre !== "string" || !genre.trim())) {
    throw new SearchParamsError("genre must be a non-empty string");
  }

  const page = parsePositiveInteger(searchParams.page, 1);
  const size = parsePositiveInteger(searchParams.size, 3);

  if (size > 100) {
    throw new SearchParamsError("size must not exceed 100");
  }

  return {
    query: query === undefined ? undefined : String(query).trim(),
    page,
    size,
    genre: genre?.trim(),
  };
}
