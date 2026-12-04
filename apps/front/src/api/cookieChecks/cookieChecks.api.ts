import type {
  CookieCheckResponse,
  CreateCookieCheckResponse,
} from "@tvmaze-sa/types/cookieChecks";
import { Api } from "api/Api";

class CookieChecksApi {
  private readonly api = new Api({
    credentials: "include",
    cache: "no-store",
  });

  createCookieCheck() {
    return this.api.request<CreateCookieCheckResponse>("/cookie-checks", {
      method: "POST",
    });
  }

  getCookieCheck() {
    return this.api.request<CookieCheckResponse>("/cookie-checks");
  }

  deleteCookieCheck() {
    return this.api.request<void>("/cookie-checks", {
      method: "DELETE",
    });
  }
}

export const cookieChecksApi = new CookieChecksApi();
