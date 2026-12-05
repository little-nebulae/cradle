import type { ValueOf } from "type-fest";

import { BaseError } from "@/std/error/classes/base";

export const NODE_SYSTEM_ERROR_ENUM = {
  NO_ENTRY: {
    CODE: "NODE_NO_ENTRY_SYSTEM_ERROR",
    ERRNO: -2,
  },
  NOT_DIRECTORY: {
    CODE: "NODE_NOT_DIRECTORY_SYSTEM_ERROR",
    ERRNO: -20,
  },
  FILE_TOO_BIG: {
    CODE: "NODE_FILE_TOO_BIG_SYSTEM_ERROR",
    ERRNO: -27,
  },
  NAME_TOO_LONG: {
    CODE: "NODE_NAME_TOO_LONG_SYSTEM_ERROR",
    ERRNO: -36,
  },
  OVERFLOW: {
    CODE: "NODE_OVERFLOW_SYSTEM_ERROR",
    ERRNO: -75,
  },
} as const satisfies Record<string, { CODE: string; ERRNO: number }>;

type NodeSystemErrorEnum = typeof NODE_SYSTEM_ERROR_ENUM;
type NodeSystemErrorShortCode = keyof NodeSystemErrorEnum;

export interface NodeSystemErrorCause<
  TErrno extends ValueOf<NodeSystemErrorEnum>["ERRNO"],
>
  extends NodeJS.ErrnoException {
  errno: TErrno;
}

export class NodeSystemError<
  TShortCode extends NodeSystemErrorShortCode,
> extends BaseError<
  NodeSystemErrorEnum[TShortCode]["CODE"],
  NodeSystemErrorCause<NodeSystemErrorEnum[TShortCode]["ERRNO"]>
> {
  readonly code: NodeSystemErrorEnum[TShortCode]["CODE"];

  constructor({
    message,
    shortCode,
    cause,
  }: {
    message?: string;
    shortCode: TShortCode;
    cause: NodeSystemErrorCause<NodeSystemErrorEnum[TShortCode]["ERRNO"]>;
  }) {
    super(message ?? cause.message, cause);
    this.name = "NodeSystemError";
    this.code = NODE_SYSTEM_ERROR_ENUM[shortCode].CODE;
  }

  static isCause<TShortCode extends NodeSystemErrorShortCode>(
    exception: NodeJS.ErrnoException,
    shortCode: TShortCode,
  ): exception is NodeSystemErrorCause<
    NodeSystemErrorEnum[TShortCode]["ERRNO"]
  > {
    return exception.errno === NODE_SYSTEM_ERROR_ENUM[shortCode].ERRNO;
  }
}
