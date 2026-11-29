import type { Request } from "express";

export class ParamsError extends Error {}

function parsePositiveInteger(value: unknown, fallback: number): number {
  if (value === undefined) return fallback;
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    throw new ParamsError("page and size must be positive integers");
  }
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1) {
    throw new ParamsError("page and size must be positive integers");
  }
  return number;
}

export function parsePaginationParams(params: Request["query"]) {
  const page = parsePositiveInteger(params.page, 1);
  const size = parsePositiveInteger(params.size, 3);
  if (size > 100) throw new ParamsError("size must not exceed 100");
  return { page, size };
}
