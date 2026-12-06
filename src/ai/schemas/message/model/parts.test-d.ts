import type { TextPart } from "ai";

import { describe, expectTypeOf, test } from "vitest";

import type { TextPartSchema } from "@/ai/schemas/message/model/parts";

describe("Part schemas' inferred types should extend their equivalent types from the ai library", () => {
  test("TextPartSchema's inferred type should extend TextPart type", () => {
    type Actual = typeof TextPartSchema.infer;
    type Expected = TextPart;

    expectTypeOf<Actual>().toExtend<Expected>();
  });
});
