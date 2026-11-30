export class TvMazeApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "TvMazeApiError";
    this.status = status;
  }
}
