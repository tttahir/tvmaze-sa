import type { CookieOptions } from "express";

export const SESSION_COOKIE_NAME = "auth_session_id";

export function getSessionCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/api",
  };
}

export function readSessionId(cookieHeader: string | undefined): string | null {
  const cookie = cookieHeader
    ?.split(";")
    .map((value) => value.trim())
    .find((value) => value.startsWith(`${SESSION_COOKIE_NAME}=`));
  if (!cookie) return null;

  try {
    return (
      decodeURIComponent(cookie.slice(SESSION_COOKIE_NAME.length + 1)) || null
    );
  } catch {
    return null;
  }
}
