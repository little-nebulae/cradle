import { ArkErrors, type } from "arktype";

import { ARKTYPE_ERROR_CODE_ENUM } from "@/arktype/constants";

export const ArkErrorsSchema = type.instanceOf(ArkErrors);

export const ArkErrorCodeSchema = type.enumerated(
  ...Object.values(ARKTYPE_ERROR_CODE_ENUM),
);
