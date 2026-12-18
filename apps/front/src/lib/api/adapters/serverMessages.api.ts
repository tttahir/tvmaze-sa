import type { ServerMessage } from "@tvmaze-sa/types/serverMessages";
import { Api } from "../core/Api";

// SSE-адаптер проверяет общий формат сообщения и передаёт payload как есть.
function isServerMessage(value: unknown): value is ServerMessage {
  return (
    value !== null &&
    typeof value === "object" &&
    "type" in value &&
    typeof value.type === "string" &&
    "payload" in value
  );
}

class ServerMessagesApi {
  private readonly api = new Api();

  subscribe(onMessage: (message: ServerMessage) => void): () => void {
    return this.api.subscribe("/events", (message) => {
      if (isServerMessage(message)) onMessage(message);
    });
  }
}

export const serverMessagesApi = new ServerMessagesApi();
