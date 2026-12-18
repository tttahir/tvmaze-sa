import type { CatalogShow } from "types/shows.js";

type Result<Data, ErrorCode extends string> =
  { data: Data; errorCode?: never } | { data?: never; errorCode: ErrorCode };

export type GetShowsResult = Result<
  CatalogShow[],
  "INVALID_PARAMS" | "SERVICE_UNAVAILABLE"
>;

export type GetShowResult = Result<
  CatalogShow,
  "NOT_FOUND" | "SERVICE_UNAVAILABLE"
>;
