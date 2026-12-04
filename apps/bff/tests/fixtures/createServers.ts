import { once } from "node:events";
import { createServer } from "node:http";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import type { TestContext } from "node:test";
import { app } from "app.js";
import type { SearchShowsResponse } from "@tvmaze-sa/types/shows";
import { shows } from "./shows.ts";

async function listen(server: Server, context: TestContext) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  context.after(async () => {
    const closed = once(server, "close");
    server.close();
    server.closeAllConnections();
    await closed;
  });
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

export async function createServers(context: TestContext) {
  const requests: URL[] = [];
  let status = 200;
  let results = shows.map((show) => ({ score: 1, show }));
  const upstream = createServer((request, response) => {
    const url = new URL(request.url!, "http://tvmaze.test");
    requests.push(url);
    const showId = Number(url.pathname.match(/^\/shows\/(\d+)$/)?.[1]);
    const show = shows.find(({ id }) => id === showId);
    const responseStatus = showId
      ? show
        ? status
        : 404
      : url.searchParams.has("q")
        ? status
        : 400;
    response.writeHead(responseStatus, { "Content-Type": "application/json" });
    response.end(
      JSON.stringify(
        responseStatus === 200
          ? showId
            ? show
            : results
          : {
              name:
                responseStatus === 400 ? "Bad Request" : "Service Unavailable",
              message:
                responseStatus === 400
                  ? "Missing required parameters: q"
                  : "TVmaze is unavailable",
              code: 0,
              status: responseStatus,
            },
      ),
    );
  });
  const previousApiUrl = process.env.TVMAZE_API_URL;
  process.env.TVMAZE_API_URL = await listen(upstream, context);
  context.after(() => {
    if (previousApiUrl === undefined) delete process.env.TVMAZE_API_URL;
    else process.env.TVMAZE_API_URL = previousApiUrl;
  });
  const baseUrl = await listen(createServer(app), context);

  return {
    baseUrl,
    requests,
    async apiRequest(path: string, options?: RequestInit) {
      return fetch(`${baseUrl}/api${path}`, options);
    },
    setStatus(value: number) {
      status = value;
    },
    clearResults() {
      results = [];
    },
    async request(query: string) {
      return fetch(`${baseUrl}/api/shows${query}`);
    },
    async search(query: string): Promise<SearchShowsResponse> {
      const response = await fetch(`${baseUrl}/api/shows?${query}`);
      if (!response.ok) throw new Error(`BFF returned ${response.status}`);
      return (await response.json()) as SearchShowsResponse;
    },
  };
}
