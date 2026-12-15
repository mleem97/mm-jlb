export type InterpolationValues = Readonly<Record<string, string | number | undefined>>;
const reservedKeys = new Set(["__proto__", "prototype", "constructor"]);

function ownDataValue(value: unknown, key: string): unknown {
  if (!value || typeof value !== "object" || reservedKeys.has(key)) return undefined;
  const descriptor = Object.getOwnPropertyDescriptor(value, key);
  // Never traverse inherited properties or invoke getters during translation lookup.
  return descriptor && "value" in descriptor ? descriptor.value : undefined;
}

export function getNestedValue(messages: unknown, path: string): string | undefined {
  if (path.length > 512) return undefined;
  const segments = path.split(".");
  if (segments.length > 32 || segments.some((segment) => !segment || reservedKeys.has(segment))) return undefined;
  let value: unknown = messages;
  for (const segment of segments) value = ownDataValue(value, segment);
  return typeof value === "string" ? value : undefined;
}

export function interpolate(template: string, values?: InterpolationValues): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (placeholder: string, key: string) => {
    const value = ownDataValue(values, key);
    return typeof value === "string" || typeof value === "number" ? String(value) : placeholder;
  });
}
