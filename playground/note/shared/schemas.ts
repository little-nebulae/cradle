import { type } from "arktype";

export const NoteSchema = type({
  name: "string",
  content: "string",
});
