import { type } from "arktype";

import { FlatArkErrorMessagesByPathSchema } from "@/arktype/schemas";
import { VALIDATION_ERROR_CODE } from "@/std/error/classes/validation";

export const NoteSchema = type({
  name: "string.nonblank <= 255",
  content: "string.nonblank",
  createdAt: "Date",
  updatedAt: "Date",
});

export const NewNoteSchema = NoteSchema.pick("name", "content");

export const InvalidNewNoteResponseBodySchema = type({
  success: "false",
  error: {
    code: type.unit(VALIDATION_ERROR_CODE),
    message: "string.nonblank",
    issues: FlatArkErrorMessagesByPathSchema,
  },
});
