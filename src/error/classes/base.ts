export abstract class BaseError<
  TCode extends string,
  TCause = undefined,
> extends Error {
  declare cause: TCause;
  abstract readonly code: TCode;

  constructor(
    message: string,
    ...[cause]: TCause extends undefined ? [] : [TCause]
  ) {
    super(message, { cause });
    this.name = "BaseError";
  }
}
