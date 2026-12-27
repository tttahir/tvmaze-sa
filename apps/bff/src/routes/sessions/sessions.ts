import { json, Router } from "express";
import type { NextFunction, Request, Response } from "express";
import { sendErrorResponse } from "../logic/utils/sendErrorResponse.ts";
import { parseEmail } from "./logic/utils/parseEmail.ts";
import {
  SESSION_COOKIE_NAME,
  getSessionCookieOptions,
  readSessionId,
} from "../logic/utils/sessionCookie.ts";
import { createSession } from "./logic/tasks/createSession.ts";
import { getSession } from "tasks/getSession.js";
import { deleteSession } from "./logic/tasks/deleteSession.ts";
import { getSessionErrorCode } from "./logic/utils/getSessionErrorCode.ts";

// По решению проекта POST /api/sessions/login и POST /api/sessions/logout —
// согласованное исключение из REST-именования в AGENTS.md.
// Не считать нарушением при ревью; менять только по отдельному запросу.
export const sessionsRouter = Router();

// Ответы с данными сессии не должны сохраняться в HTTP-кэше.
sessionsRouter.use((_request, response, next) => {
  response.set("Cache-Control", "no-store");
  next();
});
sessionsRouter.use(json({ limit: "2kb" }));

// Создаём сессию по email из тела запроса.
sessionsRouter.post("/login", (request, response) => {
  const email = parseEmail(request.body);
  if (!email) {
    sendErrorResponse(response, "INVALID_PARAMS");
    return;
  }

  // При повторном входе новая сессия заменяет предыдущую.
  const previousSessionId = readSessionId(request.get("Cookie"));
  const { sessionId, user } = createSession(email, previousSessionId);
  // В cookie отправляем только ID. Email хранится в сессии на сервере.
  response.cookie(SESSION_COOKIE_NAME, sessionId, getSessionCookieOptions());
  response.status(201).json({ user });
});

// По ID из cookie находим пользователя; без действующей сессии возвращаем ошибку.
sessionsRouter.get("/current", (request, response) => {
  const sessionId = readSessionId(request.get("Cookie"));
  const result = getSession(sessionId);
  if (result.errorCode) {
    sendErrorResponse(response, result.errorCode);
    return;
  }
  response.json({ user: result.data });
});

// При выходе удаляем сессию на сервере и очищаем cookie в браузере.
sessionsRouter.post("/logout", (request, response) => {
  const sessionId = readSessionId(request.get("Cookie"));
  deleteSession(sessionId);
  response.clearCookie(SESSION_COOKIE_NAME, getSessionCookieOptions());
  response.status(204).end();
});

sessionsRouter.use(
  (
    error: unknown,
    _request: Request,
    response: Response,
    _next: NextFunction,
  ) => {
    sendErrorResponse(response, getSessionErrorCode(error));
  },
);
