export const DEFAULT_FAILURE_REASON = "some unknown exception";

export function composeErrorMessage({
  operation,
  reason = DEFAULT_FAILURE_REASON,
}: Readonly<{
  operation: string;
  reason?: string;
}>) {
  return `Failed to ${operation} because of ${reason}.`;
}
