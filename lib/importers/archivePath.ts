/** Archive names are logical relative paths; no filesystem extraction is used. */
export function isSafeArchivePath(path: string): boolean {
  if (!path || path.length > 1024 || path.startsWith("/") || /[\\\u0000-\u001f]/.test(path)) return false;
  if (/^[A-Za-z]:/.test(path)) return false;
  return path.split("/").every((segment) => segment !== ".." && segment !== "." && segment !== "");
}
