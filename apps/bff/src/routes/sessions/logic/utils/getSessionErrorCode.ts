export function getSessionErrorCode(error: unknown) {
  const type =
    error && typeof error === "object" && "type" in error ? error.type : null;
  return type === "entity.parse.failed" || type === "entity.too.large"
    ? "INVALID_PARAMS"
    : "SERVICE_UNAVAILABLE";
}
