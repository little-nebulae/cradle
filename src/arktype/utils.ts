import type { ArkErrors } from "arktype";

import type { SerializedArkErrors } from "@/arktype/schemas";

import { SerializedArkErrorsSchema } from "@/arktype/schemas";

export function serializeArkErrors(errors: ArkErrors): SerializedArkErrors {
  return SerializedArkErrorsSchema.assert(errors.toJSON());
}
