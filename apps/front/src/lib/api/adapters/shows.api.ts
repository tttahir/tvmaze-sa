import { Api } from "../core/Api";
import type {
  SearchShowsParams,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";

class ShowsApi {
  private readonly api = new Api();

  searchShows(params: SearchShowsParams, signal: AbortSignal) {
    return this.api.request<SearchShowsResponse>("/shows", {
      params: { ...params },
      signal,
    });
  }
}

export const showsApi = new ShowsApi();
