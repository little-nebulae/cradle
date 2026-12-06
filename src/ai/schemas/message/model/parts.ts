import { type } from "arktype";

import { ProviderOptionsSchema } from "@/ai/schemas/provider-options";

export const TextPartSchema = type({
  type: "'text'",
  text: "string",
  "providerOptions?": ProviderOptionsSchema,
});
