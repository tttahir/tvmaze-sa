export function getStatusMessage(
  status: "LOADING" | "READY" | "ERROR",
  totalElements: number,
) {
  if (status === "READY" && totalElements === 0) {
    return "В избранном пока нет шоу.";
  }

  return "";
}
