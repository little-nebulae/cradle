import type { ArkErrors } from "arktype";

import type { SerializedArkError } from "@/arktype/schemas";

import { SerializedArkErrorSchema } from "@/arktype/schemas";

export function serializeArkErrors(errors: ArkErrors): SerializedArkError[] {
  return SerializedArkErrorSchema.array().assert(errors.toJSON());
}
