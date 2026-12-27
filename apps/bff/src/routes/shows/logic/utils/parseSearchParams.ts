import type { Request } from "express";
import type { SearchShowsParams } from "@tvmaze-sa/types/shows";
import {
  ParamsError,
  parsePaginationParams,
} from "routes/logic/utils/parsePaginationParams.js";

export function parseSearchParams(
  searchParams: Request["query"],
): SearchShowsParams {
  const { query, genre } = searchParams;

  if (genre !== undefined && (typeof genre !== "string" || !genre.trim())) {
    throw new ParamsError("genre must be a non-empty string");
  }

  return {
    ...parsePaginationParams(searchParams),
    query: query === undefined ? undefined : String(query).trim(),
    genre: genre?.trim(),
  };
}
