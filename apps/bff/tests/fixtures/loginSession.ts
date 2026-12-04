import assert from "node:assert/strict";
import type { SessionResponse } from "@tvmaze-sa/types/sessions";
import type { createServers } from "./createServers.ts";

export async function loginSession(
  server: Awaited<ReturnType<typeof createServers>>,
  email: string,
  cookie?: string,
) {
  const response = await server.apiRequest("/sessions/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(cookie ? { Cookie: cookie } : {}),
    },
    body: JSON.stringify({ email }),
  });
  assert.equal(response.status, 201);
  assert.equal(response.headers.get("cache-control"), "no-store");
  const setCookie = response.headers.get("set-cookie");
  assert.ok(setCookie);
  const data = (await response.json()) as SessionResponse;
  return { data, cookie: setCookie.split(";")[0], setCookie };
}
