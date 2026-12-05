import {
  InvalidNewNoteResponseBodySchema,
  NewNoteSchema,
} from "@note/shared/schemas";
import { flatMessagesByPath, type } from "arktype";
import { H3, readBody, serve } from "h3";

const api = new H3()
  .get("/", () => "OK")
  .post("/notes", async (event) => {
    const body = await readBody(event, { type: "json" });

    const output = NewNoteSchema(body);
    if (output instanceof type.errors) {
      const message = output.summary;
      console.error(message);

      event.res.status = 422;
      event.res.statusText = "Unprocessable Content";
      return InvalidNewNoteResponseBodySchema.from({
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message,
          issues: flatMessagesByPath(output),
        },
      });
    }

    return "ok";
  });

serve(api, { port: 3000 });
