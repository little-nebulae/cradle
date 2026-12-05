import {
  InvalidNewNoteResponseBodySchema,
  NewNoteSchema,
} from "@note/shared/schemas";
import { flatMessagesByPath, type } from "arktype";
import { H3, HTTPError, readBody, serve } from "h3";

const api = new H3()
  .get("/", () => "OK")
  .post("/notes", async (event) => {
    const body = await readBody(event, { type: "json" });

    const output = NewNoteSchema(body);
    if (output instanceof type.errors) {
      const message = output.summary;
      console.error(message);
      throw new HTTPError({
        status: 422,
        statusText: "Unprocessable Content",
        body: InvalidNewNoteResponseBodySchema.from({
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message,
            issues: flatMessagesByPath(output),
          },
        }),
      });
    }
  });

serve(api, { port: 3000 });
