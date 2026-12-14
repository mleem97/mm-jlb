import { headers } from "next/headers";
import { getAccessKey, readAccessCookie, verifyAccessSession } from "./accessSession";

type HeaderSource = Pick<Headers, "get">;

export class ServerAccessError extends Error {
  constructor(message: string, readonly status: number, readonly retryAfter?: number) {
    super(message);
  }
}

const configurationMessage = "Die Serverfunktionen sind vom Betreiber noch nicht freigeschaltet. Der lokale Editor und Export bleiben verfügbar.";

function localRequestOrigin(requestHeaders: HeaderSource, requestUrl?: string): string {
  const parsed = requestUrl ? new URL(requestUrl) : null;
  const protocol = parsed?.protocol ?? "http:";
  if (protocol !== "http:" && protocol !== "https:") throw new Error("Invalid request protocol");
  const host = requestHeaders.get("host");
  if (host !== null) {
    // NextRequest normalizes loopback IPs in .url to localhost. Preserve the
    // actual Host authority, without trusting proxy headers or accepting a URL.
    if (!/^(?:localhost|127\.0\.0\.1|\[::1\])(?::[0-9]{1,5})?$/i.test(host)) {
      throw new Error("Invalid local request host");
    }
    return new URL(`${protocol}//${host}`).origin;
  }
  if (parsed && ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname)) return parsed.origin;
  throw new Error("Missing local request origin");
}

export function resolveServerOrigin(requestHeaders: HeaderSource, requestUrl?: string): string {
  const configured = process.env.JLB_PUBLIC_ORIGIN;
  if (configured) {
    try {
      const url = new URL(configured);
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
        throw new Error("Invalid public origin");
      }
      return url.origin;
    } catch {
      throw new ServerAccessError(configurationMessage, 503);
    }
  }
  // Only loopback development may infer its origin. Deployments use an explicit canonical URL.
  try {
    return localRequestOrigin(requestHeaders, requestUrl);
  } catch {
    // A present, non-loopback or malformed Host never falls back to Next's URL.
  }
  throw new ServerAccessError(configurationMessage, 503);
}

export function requireSameOrigin(requestHeaders: HeaderSource, origin: string): void {
  const requestOrigin = requestHeaders.get("origin");
  if (requestOrigin !== origin || requestHeaders.get("sec-fetch-site") === "cross-site") {
    throw new ServerAccessError("Die Anfrage muss von dieser Anwendung stammen.", 403);
  }
}

export function serverAccessStatus(requestHeaders: HeaderSource, requestUrl?: string) {
  const key = getAccessKey();
  if (!key) return { configured: false, authorized: false };
  try {
    const origin = resolveServerOrigin(requestHeaders, requestUrl);
    return { configured: true, authorized: verifyAccessSession(readAccessCookie(requestHeaders.get("cookie"), origin), origin, key) };
  } catch {
    return { configured: false, authorized: false };
  }
}

/** Enforce authorization at each server boundary, including directly invoked Server Actions. */
export async function auth(request?: Request): Promise<void> {
  const requestHeaders = request?.headers ?? await headers();
  if (!getAccessKey()) throw new ServerAccessError(configurationMessage, 503);
  const origin = resolveServerOrigin(requestHeaders, request?.url);
  requireSameOrigin(requestHeaders, origin);
  if (!serverAccessStatus(requestHeaders, request?.url).authorized) {
    throw new ServerAccessError("Bitte entsperre zuerst die Serverfunktionen in den KI- oder E-Mail-Einstellungen.", 401);
  }
}

let unlockWindowStart = 0;
let unlockAttempts = 0;
const UNLOCK_WINDOW_MS = 60_000;
const MAX_UNLOCK_ATTEMPTS = 20;

export function reserveUnlockAttempt(): void {
  const now = Date.now();
  if (now - unlockWindowStart >= UNLOCK_WINDOW_MS) {
    unlockWindowStart = now;
    unlockAttempts = 0;
  }
  // This bounded process-wide limit does not trust spoofable client IP headers.
  if (unlockAttempts >= MAX_UNLOCK_ATTEMPTS) {
    const retryAfter = Math.max(1, Math.ceil((unlockWindowStart + UNLOCK_WINDOW_MS - now) / 1000));
    throw new ServerAccessError("Zu viele Entsperrversuche. Bitte warte eine Minute.", 429, retryAfter);
  }
  unlockAttempts += 1;
}
