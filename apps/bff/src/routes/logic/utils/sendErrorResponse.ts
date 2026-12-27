import type { Response } from "express";

export const errorStatuses = {
  INVALID_PARAMS: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  SERVICE_UNAVAILABLE: 503,
} as const;

export function sendErrorResponse(
  response: Response,
  errorCode: keyof typeof errorStatuses,
): void {
  response.status(errorStatuses[errorCode]).type("text/plain").send(errorCode);
}
