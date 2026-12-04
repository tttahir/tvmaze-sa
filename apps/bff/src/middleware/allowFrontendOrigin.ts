import type { RequestHandler } from "express";

export const allowFrontendOrigin: RequestHandler = (
  request,
  response,
  next,
) => {
  const frontendOrigin = process.env.FRONTEND_ORIGIN;

  response.vary("Origin");
  if (frontendOrigin && request.get("Origin") === frontendOrigin) {
    response.set("Access-Control-Allow-Origin", frontendOrigin);
    response.set("Access-Control-Allow-Credentials", "true");
    response.set(
      "Access-Control-Allow-Methods",
      "GET, POST, PUT, DELETE, OPTIONS",
    );
  }

  if (request.method === "OPTIONS") {
    response.sendStatus(204);
    return;
  }

  next();
};
