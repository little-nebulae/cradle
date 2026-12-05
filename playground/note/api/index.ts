import { H3, serve } from "h3";

const api = new H3().get("/", () => "OK");

serve(api, { port: 3000 });
