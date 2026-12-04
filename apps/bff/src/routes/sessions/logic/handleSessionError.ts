import type { ErrorRequestHandler } from "express";
import { sendErrorResponse } from "routes/logic/sendErrorResponse.js";

export const handleSessionError: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  _next,
) => {
  const type =
    error && typeof error === "object" && "type" in error ? error.type : null;
  sendErrorResponse(
    response,
    type === "entity.parse.failed" || type === "entity.too.large"
      ? "INVALID_PARAMS"
      : "SERVICE_UNAVAILABLE",
  );
};
