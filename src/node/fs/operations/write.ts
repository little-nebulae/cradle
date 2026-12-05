import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { NodeFileTooBigSystemError } from "@/node/error/classes/system/file-too-big";
import { NodeNameTooLongSystemError } from "@/node/error/classes/system/name-too-long";
import { NodeNoEntrySystemError } from "@/node/error/classes/system/no-entry";
import { NodeNotDirectorySystemError } from "@/node/error/classes/system/not-directory";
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
        if (NodeNoEntrySystemError.isCause(error)) {
          return new NodeNoEntrySystemError({
            message: composeErrorMessage({
              operation,
              reason: `a directory component in ${absolutePath} does not exist or is a dangling symbolic link`,
            }),
            cause: error,
          });
        }
        if (NodeNotDirectorySystemError.isCause(error)) {
          return new NodeNotDirectorySystemError({
            message: composeErrorMessage({
              operation,
              reason: `a component used as a directory in ${absolutePath} is not a directory`,
            }),
            cause: error,
          });
        }
        if (NodeFileTooBigSystemError.isCause(error)) {
          return new NodeFileTooBigSystemError({
            message: composeErrorMessage({
              operation,
              reason:
                "the content exceeds the implementation-defined maximum file size or the process's file size limit",
            }),
            cause: error,
          });
        }
        if (NodeNameTooLongSystemError.isCause(error)) {
          return new NodeNameTooLongSystemError({
            message: composeErrorMessage({
              operation: "write text file",
              reason: "path was too long",
            }),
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
