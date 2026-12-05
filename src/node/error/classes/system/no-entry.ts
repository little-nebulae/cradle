import { BaseError } from "@/std/error/classes/base";

export const NODE_NO_ENTRY_SYSTEM_ERROR_ENUM = {
  CODE: "NODE_NO_ENTRY_SYSTEM_ERROR",
  CAUSE: { ERRNO: -2 },
} as const;

export type NodeNoEntrySystemErrorCode =
  typeof NODE_NO_ENTRY_SYSTEM_ERROR_ENUM.CODE;

export interface NodeNoEntrySystemErrorCause extends NodeJS.ErrnoException {
  errno: typeof NODE_NO_ENTRY_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
}

export class NodeNoEntrySystemError extends BaseError<
  typeof NODE_NO_ENTRY_SYSTEM_ERROR_ENUM.CODE,
  NodeNoEntrySystemErrorCause
> {
  readonly code = NODE_NO_ENTRY_SYSTEM_ERROR_ENUM.CODE;

  constructor({
    message,
    cause,
  }: {
    message?: string;
    cause: NodeNoEntrySystemErrorCause;
  }) {
    super(message ?? cause.message, cause);
    this.name = "NodeNoEntrySystemError";
  }

  static isCause(
    exception: NodeJS.ErrnoException,
  ): exception is NodeNoEntrySystemErrorCause {
    return exception.errno === NODE_NO_ENTRY_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
  }
}
