export type TaskResult<Data, ErrorCode extends string> =
  { data: Data; errorCode?: never } | { data?: never; errorCode: ErrorCode };
