import { BaseError } from "@/std/error/classes/base";

export const NODE_FILE_TOO_BIG_SYSTEM_ERROR_ENUM = {
  CODE: "NODE_FILE_TOO_BIG_SYSTEM_ERROR",
  CAUSE: { ERRNO: -27 },
} as const;

export type NodeFileTooBigSystemErrorCode =
  typeof NODE_FILE_TOO_BIG_SYSTEM_ERROR_ENUM.CODE;

export interface NodeFileTooBigSystemErrorCause extends NodeJS.ErrnoException {
  errno: typeof NODE_FILE_TOO_BIG_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
}

export class NodeFileTooBigSystemError extends BaseError<
  NodeFileTooBigSystemErrorCode,
  NodeFileTooBigSystemErrorCause
> {
  readonly code = NODE_FILE_TOO_BIG_SYSTEM_ERROR_ENUM.CODE;

  constructor({
    message,
    cause,
  }: {
    message?: string;
    cause: NodeFileTooBigSystemErrorCause;
  }) {
    super(message ?? cause.message, cause);
    this.name = "NodeFileTooBigSystemError";
  }

  static isCause(
    exception: NodeJS.ErrnoException,
  ): exception is NodeFileTooBigSystemErrorCause {
    return exception.errno === NODE_FILE_TOO_BIG_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
  }
}
