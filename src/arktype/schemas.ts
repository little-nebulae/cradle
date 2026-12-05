import { ArkErrors, type } from "arktype";

import { ARKTYPE_ERROR_CODE_ENUM, SYMBOL_PREFIX } from "@/arktype/constants";

export const RegisteredSymbolSchema = type("symbol").narrow(
  (sym, ctx) =>
    Symbol.keyFor(sym) !== undefined ||
    ctx.mustBe("a registered symbol (Symbol.for)"),
);

export const EncodedSymbolSchema = type("string").narrow(
  (sym): sym is `${typeof SYMBOL_PREFIX}${string}` =>
    sym.startsWith(SYMBOL_PREFIX),
);

export const ArkErrorsSchema = type.instanceOf(ArkErrors);

export const ArkErrorCodeSchema = type.enumerated(
  ...Object.values(ARKTYPE_ERROR_CODE_ENUM),
);

export const SerializedArkErrorSchema = type({
  code: ArkErrorCodeSchema,
  path: "string[]",
  expected: "string",
  message: "string",
  "errors?": "this[]",
});
export type SerializedArkError = typeof SerializedArkErrorSchema.infer;

export const SerializedArkErrorsSchema = SerializedArkErrorSchema.array();
export type SerializedArkErrors = typeof SerializedArkErrorsSchema.infer;

export const FlatArkErrorMessagesByPathSchema = type(
  "Record<string, string[]>",
);
export type FlatArkErrorMessagesByPath =
  typeof FlatArkErrorMessagesByPathSchema.infer;
