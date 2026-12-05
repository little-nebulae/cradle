import { NewNoteSchema } from "@note/shared/schemas";
import { type } from "arktype";
import { H3, readBody, serve } from "h3";

const api = new H3()
  .get("/", () => "OK")
  .post("/notes", async (event) => {
    const body = await readBody(event, { type: "json" });

    const output = NewNoteSchema(body);
    if (output instanceof type.errors) {
      console.error(output.summary);
    }
  });

serve(api, { port: 3000 });
