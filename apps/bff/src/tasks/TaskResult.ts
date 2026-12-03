export type TaskResult<Data, ErrorCode extends string> =
  { isSuccess: true; data: Data } | { isSuccess: false; errorCode: ErrorCode };
