import { cookieChecksApi } from "api/cookieChecks/cookieChecks.api";

export async function clearCookie(): Promise<
  "CLEARED" | "CLEAR_FAILED" | "ERROR"
> {
  try {
    await cookieChecksApi.deleteCookieCheck();
    const received = await cookieChecksApi.getCookieCheck();
    return received.checkId === null ? "CLEARED" : "CLEAR_FAILED";
  } catch {
    return "ERROR";
  }
}
