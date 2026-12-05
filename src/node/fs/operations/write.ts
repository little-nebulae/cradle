import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { NodeSystemError } from "@/node/error/classes/system";
import { isNodeErrnoException } from "@/node/error/utils";
import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/node/fs/constants";
import { UnexpectedError } from "@/std/error/classes/unexpected";
import { composeErrorMessage } from "@/std/error/utils/compose-error-message";
import { isError } from "@/std/error/utils/is-error";
import { produceAsyncResult } from "@/std/result/utils/produce";

export async function nodeWriteTextFile(
  {
    path,
    text,
  }: {
    path: string;
    text: string;
  },
  { measurePerf = false }: { measurePerf?: boolean } = {},
) {
  return produceAsyncResult({
    tryFn: async () =>
      writeFile(path, text, {
        encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
      }),
    catchFn: (error) => {
      const absolutePath = resolve(path);
      const operation = `write text file to ${absolutePath}`;
      if (isError(error) && isNodeErrnoException(error)) {
        if (NodeSystemError.isCause(error, "NO_ENTRY")) {
          return new NodeSystemError({
            message: composeErrorMessage({
              operation,
              reason: `a directory component in ${absolutePath} does not exist or is a dangling symbolic link`,
            }),
            shortCode: "NO_ENTRY",
            cause: error,
          });
        }
        if (NodeSystemError.isCause(error, "NOT_DIRECTORY")) {
          return new NodeSystemError({
            message: composeErrorMessage({
              operation,
              reason: `a component used as a directory in ${absolutePath} is not a directory`,
            }),
            shortCode: "NOT_DIRECTORY",
            cause: error,
          });
        }
        if (NodeSystemError.isCause(error, "FILE_TOO_BIG")) {
          return new NodeSystemError({
            message: composeErrorMessage({
              operation,
              reason:
                "the content exceeds the implementation-defined maximum file size or the process's file size limit",
            }),
            shortCode: "FILE_TOO_BIG",
            cause: error,
          });
        }
        if (NodeSystemError.isCause(error, "NAME_TOO_LONG")) {
          return new NodeSystemError({
            message: composeErrorMessage({
              operation: "write text file",
              reason: "path was too long",
            }),
            shortCode: "NAME_TOO_LONG",
            cause: error,
          });
        }
        if (NodeSystemError.isCause(error, "OVERFLOW")) {
          return new NodeSystemError({
            message: composeErrorMessage({
              operation,
              reason: `${absolutePath} refers to a file that is too large to be
              opened`,
            }),
            shortCode: "OVERFLOW",
            cause: error,
          });
        }
      }
      return new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
      });
    },
    details: {
      input: { path, text },
      source: "@little-nebulae/cradle/src/node/fs/operations/write.ts",
    },
    measurePerf,
  });
}
