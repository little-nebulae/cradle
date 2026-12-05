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
  NodeNoEntrySystemErrorCode,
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

export const NODE_OVERFLOW_SYSTEM_ERROR_ENUM = {
  CODE: "NODE_OVERFLOW_SYSTEM_ERROR",
  CAUSE: { ERRNO: -75 },
} as const;

export type NodeOverflowSystemErrorCode =
  typeof NODE_OVERFLOW_SYSTEM_ERROR_ENUM.CODE;

export interface NodeOverflowSystemErrorCause extends NodeJS.ErrnoException {
  errno: typeof NODE_OVERFLOW_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
}

export class NodeOverflowSystemError extends BaseError<
  NodeOverflowSystemErrorCode,
  NodeOverflowSystemErrorCause
> {
  readonly code = NODE_OVERFLOW_SYSTEM_ERROR_ENUM.CODE;

  constructor({
    message,
    cause,
  }: {
    message?: string;
    cause: NodeOverflowSystemErrorCause;
  }) {
    super(message ?? cause.message, cause);
    this.name = "NodeOverflowSystemError";
  }

  static isCause(
    exception: NodeJS.ErrnoException,
  ): exception is NodeOverflowSystemErrorCause {
    return exception.errno === NODE_OVERFLOW_SYSTEM_ERROR_ENUM.CAUSE.ERRNO;
  }
}
