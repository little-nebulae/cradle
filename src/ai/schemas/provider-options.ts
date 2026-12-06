import { type } from "arktype";

import { JsonObjectSchema } from "@/arktype/schemas/json";

export const ProviderOptionsSchema = type.Record("string", JsonObjectSchema);
