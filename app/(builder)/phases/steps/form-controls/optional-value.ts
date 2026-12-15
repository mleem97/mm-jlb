/** Empty form inputs intentionally omit optional persisted fields. */
export function optionalValue(value: string | undefined): string | undefined {
  return value === "" ? undefined : value;
}
