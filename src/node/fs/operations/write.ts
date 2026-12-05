import { writeFile } from "node:fs/promises";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/node/fs/constants";
import { UnexpectedError } from "@/std/error/classes/unexpected";
import { composeErrorMessage } from "@/std/error/utils/compose-error-message";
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
    catchFn: (error) =>
      new UnexpectedError({
        message: composeErrorMessage({
          operation: `write text file to ${path}`,
        }),
        cause: error,
      }),
    details: {
      input: { path, text },
      source: "@little-nebulae/cradle/src/node/fs/operations/write.ts",
    },
    measurePerf,
  });
}
