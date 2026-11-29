import { Api } from "api/Api";
import { ApiError } from "api/ApiError";
import type {
  SearchShowsParams,
  SearchShowsResponse,
  SearchShowsError,
} from "@tvmaze-sa/types/shows";

class ShowsApi {
  private readonly api = new Api();

  async searchShows(
    params: SearchShowsParams,
    signal: AbortSignal,
  ): Promise<SearchShowsResponse | SearchShowsError> {
    try {
      return await this.api.request<SearchShowsResponse>("/shows", {
        params: { ...params },
        signal,
      });
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;

      const code = await error.response.text();
      if (
        code === "INVALID_QUERY" ||
        code === "INVALID_PARAMS" ||
        code === "SERVICE_UNAVAILABLE"
      ) {
        return code;
      }

      throw error;
    }
  }
}

export const showsApi = new ShowsApi();
