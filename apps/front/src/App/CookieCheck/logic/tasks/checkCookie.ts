import { cookieChecksApi } from "api/cookieChecks/cookieChecks.api";

export async function checkCookie(): Promise<"SUCCESS" | "BLOCKED" | "ERROR"> {
  try {
    const created = await cookieChecksApi.createCookieCheck();
    if (!created.checkId) return "ERROR";

    const received = await cookieChecksApi.getCookieCheck();
    return received.checkId === created.checkId ? "SUCCESS" : "BLOCKED";
  } catch {
    return "ERROR";
  }
}
