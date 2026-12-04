import type { AnyBaseError } from "@/error/classes/base";

export interface Success<TData> {
  success: true;
  data: TData;
}

export interface Failure<TError extends AnyBaseError> {
  success: false;
  error: TError;
}

export type Result<TData, TError extends AnyBaseError> =
  | Success<TData>
  | Failure<TError>;

export type AsyncResult<TData, TError extends AnyBaseError> = Promise<
  Result<TData, TError>
>;
