import type { Response } from "express";
import type { ServerMessage } from "@tvmaze-sa/types/serverMessages";
import { subscribeToServerMessages } from "../core/channel.js";

export function openServerMessageStream(
  response: Response,
  initialMessages: ServerMessage[],
): void {
  response.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-store",
    "X-Accel-Buffering": "no",
  });
  response.flushHeaders();

  const send = (data: string): void => {
    if (response.destroyed || response.writableEnded) return;
    try {
      if (!response.write(data)) response.destroy();
    } catch {
      response.destroy();
    }
  };

  const sendMessage = (message: ServerMessage): void => {
    if (message.type === undefined || message.payload === undefined) return;
    send("data: " + JSON.stringify(message) + "\n\n");
  };

  const unsubscribe = subscribeToServerMessages(sendMessage);
  const heartbeat = setInterval(() => send(": heartbeat\n\n"), 15_000);

  response.once("close", () => {
    clearInterval(heartbeat);
    unsubscribe();
  });

  for (const message of initialMessages) sendMessage(message);
}
