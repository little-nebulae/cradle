import { BaseError } from "@/std/error/classes/base";

export const NODE_NOT_DIRECTORY_SYSTEM_ERROR_ENUM = {
  CODE: "NODE_NOT_DIRECTORY_SYSTEM_ERROR",
  CAUSE: { ERRNO: -20 },
} as const;

export type NodeNotDirectorySystemErrorCode =
  typeof NODE_NOT_DIRECTORY_SYSTEM_ERROR_ENUM.CODE;

export interface NodeNotDirectorySystemErrorCause
  extends NodeJS.ErrnoException {
  errno: typeof NODE_NOT_DIRECTORY_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
}

export class NodeNotDirectorySystemError extends BaseError<
  NodeNotDirectorySystemErrorCode,
  NodeNotDirectorySystemErrorCause
> {
  readonly code = NODE_NOT_DIRECTORY_SYSTEM_ERROR_ENUM.CODE;

  constructor({
    message,
    cause,
  }: {
    message?: string;
    cause: NodeNotDirectorySystemErrorCause;
  }) {
    super(message ?? cause.message, cause);
    this.name = "NodeNotDirectorySystemError";
  }

  static isCause(
    exception: NodeJS.ErrnoException,
  ): exception is NodeNotDirectorySystemErrorCause {
    return exception.errno === NODE_NOT_DIRECTORY_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
  }
}
