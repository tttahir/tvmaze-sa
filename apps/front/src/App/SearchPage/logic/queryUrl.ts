export function readQueryFromUrl() {
  return new URL(window.location.href).searchParams.get("query") ?? "";
}

export function writeQueryToUrl(query: string) {
  const url = new URL(window.location.href);

  if (query) {
    url.searchParams.set("query", query);
  } else {
    url.searchParams.delete("query");
  }

  window.history.replaceState(window.history.state, "", url);
}
