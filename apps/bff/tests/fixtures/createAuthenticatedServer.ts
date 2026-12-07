import type { TestContext } from "node:test";
import type { SearchShowsResponse } from "@tvmaze-sa/types/shows";
import { createServers } from "./createServers.ts";
import { loginSession } from "./loginSession.ts";

export async function createAuthenticatedServer(
  context: TestContext,
  email = "alice@example.com",
) {
  const server = await createServers(context);
  const { cookie } = await loginSession(server, email);

  function apiRequest(path: string, options?: RequestInit) {
    const headers = new Headers(options?.headers);
    if (!headers.has("Cookie")) headers.set("Cookie", cookie);
    return server.apiRequest(path, { ...options, headers });
  }

  return {
    ...server,
    cookie,
    apiRequest,
    async search(query: string): Promise<SearchShowsResponse> {
      const response = await apiRequest(`/shows?${query}`);
      if (!response.ok) throw new Error(`BFF returned ${response.status}`);
      return response.json() as Promise<SearchShowsResponse>;
    },
  };
}
