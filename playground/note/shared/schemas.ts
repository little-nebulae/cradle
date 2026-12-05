import { type } from "arktype";

export const NoteSchema = type({
  name: "string.nonblank <= 255",
  content: "string.nonblank",
  createdAt: "Date",
  updatedAt: "Date",
});

export const NewNoteSchema = NoteSchema.pick("name", "content");
