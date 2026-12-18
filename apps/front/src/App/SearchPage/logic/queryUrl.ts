export function readSearchParams(params: URLSearchParams) {
  const page = Number(params.get("page"));

  return {
    query: params.get("query") ?? "",
    genre: params.get("genre") ?? undefined,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
  };
}

type SearchParamsUpdate = {
  query?: string;
  genre?: string | null;
  page?: number;
};

export function buildSearchParams(
  current: URLSearchParams,
  { query, genre, page }: SearchParamsUpdate,
) {
  const params = new URLSearchParams(current);
  const isNewQuery =
    query !== undefined && query.trim() !== (current.get("query") ?? "").trim();

  if (isNewQuery) {
    params.delete("genre");
  }

  if (isNewQuery || genre !== undefined) {
    params.delete("page");
  }

  const values = {
    query: query === "" ? null : query,
    genre,
    page: page === 1 ? null : page,
  };

  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) continue;

    if (value === null) {
      params.delete(key);
    } else {
      params.set(key, String(value));
    }
  }

  return { params, isNewQuery };
}
