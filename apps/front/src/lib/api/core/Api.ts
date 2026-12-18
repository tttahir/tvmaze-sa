import { ApiError } from "./ApiError";

export type ApiErrorCode =
  "INVALID_PARAMS" | "UNAUTHORIZED" | "SERVICE_UNAVAILABLE";

interface QueryParams {
  [key: string]: string | number | boolean | null | undefined;
}

export interface ApiConfig extends Omit<RequestInit, "body"> {
  baseUrl: string;
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  params?: QueryParams;
  body?: unknown;
}

/** Client for JSON requests and server messages. */
export class Api {
  private readonly baseUrl: string;
  private readonly config: Omit<ApiConfig, "baseUrl">;

  constructor({
    baseUrl = new URL("/api", window.location.origin).href,
    ...config
  }: Partial<ApiConfig> = {}) {
    this.baseUrl = baseUrl;
    this.config = config;
  }

  async request<T = unknown>(
    path: string,
    { params, body, headers, ...options }: RequestOptions = {},
  ): Promise<T | ApiErrorCode> {
    const url = this.createUrl(path);

    for (const [key, value] of Object.entries(params ?? {})) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    }

    const newHeaders = new Headers(headers);

    if (!newHeaders.has("Accept")) newHeaders.set("Accept", "application/json");
    if (body !== undefined && !newHeaders.has("Content-Type")) {
      newHeaders.set("Content-Type", "application/json");
    }

    const response = await fetch(url, {
      ...this.config,
      ...options,
      headers: newHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    });

    if (!response.ok) {
      const code = await response.clone().text();
      if (
        code === "INVALID_PARAMS" ||
        code === "UNAUTHORIZED" ||
        code === "SERVICE_UNAVAILABLE"
      ) {
        return code;
      }
      throw new ApiError(response);
    }
    if (response.status === 204) return undefined as T;

    return response.json();
  }

  subscribe(path: string, onMessage: (message: unknown) => void): () => void {
    const source = new EventSource(this.createUrl(path), {
      withCredentials: this.config.credentials === "include",
    });

    source.onmessage = (event) => {
      let message: unknown;
      try {
        message = JSON.parse(event.data);
      } catch {
        return;
      }
      onMessage(message);
    };

    return () => {
      source.onmessage = null;
      source.close();
    };
  }

  private createUrl(path: string): URL {
    return new URL(
      path.replace(/^\/+/, ""),
      `${this.baseUrl.replace(/\/+$/, "")}/`,
    );
  }
}
