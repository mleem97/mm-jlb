/** Copy map entries so arbitrary imported IDs never become object properties. */
export function withMapValue<T>(previous: ReadonlyMap<string, T>, key: string, value: T): ReadonlyMap<string, T> {
  return new Map(previous).set(key, value);
}

export function withoutMapKey<T>(previous: ReadonlyMap<string, T>, key: string): ReadonlyMap<string, T> {
  return new Map(Array.from(previous.entries()).filter(([entryKey]) => entryKey !== key));
}
