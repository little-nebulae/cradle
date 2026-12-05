import { codec } from "arktype/codecs";

import { SYMBOL_PREFIX } from "@/arktype/constants";
import { EncodedSymbolSchema, RegisteredSymbolSchema } from "@/arktype/schemas";

export const SymbolCodec = codec(EncodedSymbolSchema, RegisteredSymbolSchema, {
  decode: (encodedSym) => Symbol.for(encodedSym.slice(SYMBOL_PREFIX.length)),
  encode: (sym) => `${SYMBOL_PREFIX}${Symbol.keyFor(sym)!}`,
});
