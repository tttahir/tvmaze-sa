import type { Request } from "express";
import type { SearchShowsParams } from "@tvmaze-sa/types/shows";

export class SearchParamsError extends Error {}

function parsePositiveInteger(value: unknown, fallback: number): number {
  if (value === undefined) return fallback;

  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    throw new SearchParamsError("page and pageSize must be positive integers");
  }

  const number = Number(value);

  if (!Number.isSafeInteger(number) || number < 1) {
    throw new SearchParamsError("page and pageSize must be positive integers");
  }

  return number;
}

export function parseSearchParams(query: Request["query"]): SearchShowsParams {
  const { q, genre } = query;

  if (genre !== undefined && (typeof genre !== "string" || !genre.trim())) {
    throw new SearchParamsError("genre must be a non-empty string");
  }

  const page = parsePositiveInteger(query.page, 1);
  const pageSize = parsePositiveInteger(query.pageSize, 3);

  if (pageSize > 100) {
    throw new SearchParamsError("pageSize must not exceed 100");
  }

  return {
    q: q === undefined ? undefined : String(q).trim(),
    page,
    pageSize,
    genre: genre?.trim(),
  };
}
