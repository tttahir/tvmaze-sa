export function getStatusMessage(
  status: "load" | "ready" | "error",
  totalElements: number,
) {
  if (status === "ready" && totalElements === 0) {
    return "В избранном пока нет шоу.";
  }

  return "";
}
