import type { User } from "@tvmaze-sa/types/sessions";

// В cookie хранится только ID сессии; здесь он связан с email пользователя.
export const sessionsStore: Record<string, User | undefined> =
  Object.create(null);
