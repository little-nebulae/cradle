import { BaseError } from "@/std/error/classes/base";

export const NODE_NAME_TOO_LONG_SYSTEM_ERROR_ENUM = {
  CODE: "NODE_NAME_TOO_LONG_SYSTEM_ERROR",
  CAUSE: { ERRNO: -36 },
} as const;

export type NodeNameTooLongSystemErrorCode =
  typeof NODE_NAME_TOO_LONG_SYSTEM_ERROR_ENUM.CODE;

export interface NodeNameTooLongSystemErrorCause extends NodeJS.ErrnoException {
  errno: typeof NODE_NAME_TOO_LONG_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
}

export class NodeNameTooLongSystemError extends BaseError<
  NodeNameTooLongSystemErrorCode,
  NodeNameTooLongSystemErrorCause
> {
  readonly code = NODE_NAME_TOO_LONG_SYSTEM_ERROR_ENUM.CODE;

  constructor({
    message,
    cause,
  }: {
    message?: string;
    cause: NodeNameTooLongSystemErrorCause;
  }) {
    super(message ?? cause.message, cause);
    this.name = "NodeNameTooLongSystemError";
  }

  static isCause(
    exception: NodeJS.ErrnoException,
  ): exception is NodeNameTooLongSystemErrorCause {
    return exception.errno === NODE_NAME_TOO_LONG_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
  }
}
