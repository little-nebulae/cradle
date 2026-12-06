import { type } from "arktype";

export const TextPartSchema = type({
  type: "'text'",
  text: "string",
});
