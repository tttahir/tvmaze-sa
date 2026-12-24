import type { ServerMessage } from "@tvmaze-sa/types/serverMessages";
import { Api } from "../core/Api";

class ServerMessagesApi {
  private readonly api = new Api();

  subscribe(onMessage: (message: ServerMessage) => void): () => void {
    return this.api.subscribe("/events", (message) => {
      onMessage(message as ServerMessage);
    });
  }
}

export const serverMessagesApi = new ServerMessagesApi();
