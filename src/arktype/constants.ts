import type { ArkErrorCode } from "arktype";

import { type } from "arktype";

export const ARKTYPE_ERROR_CODE_ENUM = {
  AFTER: "after",
  BEFORE: "before",
  DISCRIMINANT: "discriminant",
  DIVISOR: "divisor",
  DOMAIN: "domain",
  EXACTLENGTH: "exactLength",
  MAX: "max",
  MAXLENGTH: "maxLength",
  MIN: "min",
  MINLENGTH: "minLength",
  NOTEQUAL: "notEqual",
  NOTEQUALLENGTH: "notEqualLength",
  PATTERN: "pattern",
  PREDICATE: "predicate",
  PROTO: "proto",
  REQUIRED: "required",
  UNDECLARED: "undeclared",
  UNION: "union",
  UNIT: "unit",
} as const satisfies Record<Uppercase<ArkErrorCode>, ArkErrorCode>;

export const ArkErrorCodeSchema = type.enumerated(
  ...Object.values(ARKTYPE_ERROR_CODE_ENUM),
);
