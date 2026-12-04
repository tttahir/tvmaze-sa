import { randomUUID } from "node:crypto";
import { Router } from "express";

const COOKIE_NAME = "tvmazeCookieCheck";
const cookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "none",
  path: "/api/cookie-checks",
} as const;

export const cookieChecksRouter = Router();

cookieChecksRouter.use((_request, response, next) => {
  response.set("Cache-Control", "no-store");
  next();
});

cookieChecksRouter.post("/", (_request, response) => {
  const checkId = randomUUID();
  response.cookie(COOKIE_NAME, checkId, {
    ...cookieOptions,
    maxAge: 5 * 60 * 1000,
  });
  response.status(201).json({ checkId });
});

cookieChecksRouter.get("/", (request, response) => {
  const cookie = request
    .get("Cookie")
    ?.split(";")
    .map((value) => value.trim())
    .find((value) => value.startsWith(`${COOKIE_NAME}=`));
  const checkId = cookie?.slice(COOKIE_NAME.length + 1) ?? null;
  response.json({ checkId });
});

cookieChecksRouter.delete("/", (_request, response) => {
  response.clearCookie(COOKIE_NAME, cookieOptions);
  response.status(204).end();
});
