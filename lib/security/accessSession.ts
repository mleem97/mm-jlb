import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const ACCESS_SESSION_SECONDS = 8 * 60 * 60;

export function getAccessKey(): string | null {
  const key = process.env.JLB_SERVER_ACCESS_KEY ?? "";
  return key.length >= 32 && key.length <= 4096 ? key : null;
}

export function matchesAccessKey(candidate: string, key: string): boolean {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(candidate), digest(key));
}

function signature(payload: string, origin: string, key: string): string {
  return createHmac("sha256", key)
    .update(["jlb-server-access-v1", origin, payload].join("\n"))
    .digest("base64url");
}

export function createAccessSession(origin: string, key: string): string {
  const expires = Math.floor(Date.now() / 1000) + ACCESS_SESSION_SECONDS;
  const payload = [expires, randomBytes(24).toString("base64url")].join(".");
  return [payload, signature(payload, origin, key)].join(".");
}

export function verifyAccessSession(value: string | null, origin: string, key: string): boolean {
  if (!value || value.length > 200) return false;
  const parts = value.split(".");
  if (parts.length !== 3) return false;
  const [expiresText, nonce, receivedSignature] = parts;
  if (!/^\d{10,12}$/.test(expiresText) || !/^[\w-]{32}$/.test(nonce)) return false;
  if (!/^[\w-]{43}$/.test(receivedSignature)) return false;
  const expires = Number(expiresText);
  const now = Math.floor(Date.now() / 1000);
  if (expires <= now || expires > now + ACCESS_SESSION_SECONDS) return false;
  const expected = signature([expiresText, nonce].join("."), origin, key);
  return timingSafeEqual(Buffer.from(receivedSignature), Buffer.from(expected));
}

export function accessCookieName(origin: string): string {
  return origin.startsWith("https:") ? "__Host-jlb-access" : "jlb-access";
}

export function readAccessCookie(cookieHeader: string | null, origin: string): string | null {
  const prefix = accessCookieName(origin) + "=";
  const matches = (cookieHeader ?? "").split(";").map((part) => part.trim())
    .filter((part) => part.startsWith(prefix));
  // Ambiguous duplicate cookies are rejected instead of trusting browser ordering.
  return matches.length === 1 ? matches[0].slice(prefix.length) : null;
}

export function serializeAccessCookie(value: string, origin: string, maxAge = ACCESS_SESSION_SECONDS): string {
  const attributes = [
    accessCookieName(origin) + "=" + value,
    "Path=/", "HttpOnly", "SameSite=Strict", "Max-Age=" + maxAge,
  ];
  if (origin.startsWith("https:")) attributes.push("Secure");
  return attributes.join("; ");
}
