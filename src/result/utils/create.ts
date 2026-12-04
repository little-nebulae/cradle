import type { AnyBaseError } from "@/error/classes/base";
import type { Failure, Success } from "@/result/types";

export function createSuccess<TData>(data: TData): Success<TData> {
  return { success: true, data };
}

export function createFailure<TError extends AnyBaseError>(
  error: TError,
): Failure<TError> {
  return { success: false, error };
}
