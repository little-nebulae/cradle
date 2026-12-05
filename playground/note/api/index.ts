import { H3, readBody, serve } from "h3";

const api = new H3()
  .get("/", () => "OK")
  .post("/notes", async (event) => {
    const body = await readBody(event, { type: "json" });
  });

serve(api, { port: 3000 });
