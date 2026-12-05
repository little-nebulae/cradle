import { ArkErrors, type } from "arktype";

import { ARKTYPE_ERROR_CODE_ENUM } from "@/arktype/constants";

// Only registry symbols (Symbol.for) can round-trip
export const RegisteredSymbol = type("symbol").narrow(
  (sym, ctx) =>
    Symbol.keyFor(sym) !== undefined ||
    ctx.mustBe("a registered symbol (Symbol.for)"),
);

export const ArkErrorsSchema = type.instanceOf(ArkErrors);

export const ArkErrorCodeSchema = type.enumerated(
  ...Object.values(ARKTYPE_ERROR_CODE_ENUM),
);

export const JsonArkErrorSchema = type({
  code: ArkErrorCodeSchema,
  path: "string[]",
  expected: "string",
  message: "string",
  "errors?": "this[]",
});
export type JsonArkError = typeof JsonArkErrorSchema.infer;
