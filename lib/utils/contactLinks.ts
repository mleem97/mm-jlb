export type ContactProtocol = "mailto" | "tel";

/** Base64 only hides contact details from simple crawlers; it is not encryption. */
export function decodeContact(encoded: string): string {
  if (encoded.length > 4096) return "";
  try { return atob(encoded); } catch { return ""; }
}

export function contactHref(protocol: ContactProtocol, value: string): string | undefined {
  if (value.length > 1024 || [...value].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)) return;
  const text = value.trim();
  if (protocol === "mailto") {
    // One address only: no injected headers, query parameters, or alternative schemes.
    if (!/^[^\s@:?&#%]+@[^\s@:?&#%]+\.[^\s@:?&#%]+$/.test(text)) return;
    return `mailto:${encodeURIComponent(text).replace("%40", "@")}`;
  }
  if (protocol === "tel" && /^\+?[0-9 ()-]{3,64}$/.test(text)) return `tel:${text.replace(/[ ()-]/g, "")}`;
}
