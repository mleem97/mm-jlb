// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { randomBytes } from "node:crypto";
import { NextRequest } from "next/server";
import { GET, POST, DELETE } from "@/app/api/server-access/route";
import { auth, serverAccessStatus } from "@/lib/security/serverAccess";
import { ACCESS_SESSION_SECONDS, accessCookieName, createAccessSession, verifyAccessSession } from "@/lib/security/accessSession";

const origin = "https://jlb.example.test";
const accessKey = "test-access-key-".repeat(4);
let now = Date.now();

function request(method = "POST", key = accessKey, headers: HeadersInit = {}): Request {
  return new Request(origin + "/api/server-access", {
    method,
    headers: { Origin: origin, "Content-Type": "application/json", ...headers },
    body: method === "POST" ? JSON.stringify({ key }) : undefined,
  });
}

function authorizedHeaders(value = createAccessSession(origin, accessKey)) {
  return new Headers({ Origin: origin, Cookie: accessCookieName(origin) + "=" + value });
}

beforeEach(() => {
  now += 60_001;
  vi.useFakeTimers();
  vi.setSystemTime(now);
  vi.stubEnv("JLB_SERVER_ACCESS_KEY", accessKey);
  vi.stubEnv("JLB_PUBLIC_ORIGIN", origin);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe("server feature authorization", () => {
  it("fails closed when no sufficiently long access key is configured", async () => {
    vi.stubEnv("JLB_SERVER_ACCESS_KEY", "short");
    expect(await GET(request("GET")).json()).toEqual({ configured: false, authorized: false });
    expect((await POST(request())).status).toBe(503);
    await expect(auth(request())).rejects.toMatchObject({ status: 503 });
  });

  it("requires a canonical public origin for a deployed host", async () => {
    vi.stubEnv("JLB_PUBLIC_ORIGIN", "");
    expect((await POST(request())).status).toBe(503);
    expect(await GET(request("GET")).json()).toEqual({ configured: false, authorized: false });
  });

  it.each(["127.0.0.1:3100", "localhost:3100", "[::1]:3100"])("uses the actual loopback Host despite Next URL normalization: %s", async (host) => {
    vi.stubEnv("JLB_PUBLIC_ORIGIN", "");
    const localOrigin = "http://" + host;
    const headers = { Host: host, Origin: localOrigin, "Content-Type": "application/json" };
    const incoming = new NextRequest(localOrigin + "/api/server-access", { method: "POST", headers, body: JSON.stringify({ key: accessKey }) });
    expect(new URL(incoming.url).hostname).toBe("localhost");
    const response = await POST(incoming);
    expect(response.status).toBe(200);
    const cookie = response.headers.get("set-cookie")?.split(";")[0] ?? "";
    const authorized = new NextRequest(localOrigin + "/api/ai/generate", { method: "POST", headers: { ...headers, Cookie: cookie } });
    await expect(auth(authorized)).resolves.toBeUndefined();
    expect(await GET(authorized).json()).toEqual({ configured: true, authorized: true });
  });

  it("returns disabled status for an unconfigured actual loopback request", async () => {
    vi.stubEnv("JLB_PUBLIC_ORIGIN", "");
    vi.stubEnv("JLB_SERVER_ACCESS_KEY", "");
    const localOrigin = "http://127.0.0.1:3100";
    const incoming = new NextRequest(localOrigin + "/api/server-access", { method: "POST", headers: { Host: "127.0.0.1:3100", Origin: localOrigin, "Content-Type": "application/json" }, body: JSON.stringify({ key: "incorrect" }) });
    expect((await POST(incoming)).status).toBe(503);
  });

  it("preserves HTTPS when deriving a loopback origin", async () => {
    vi.stubEnv("JLB_PUBLIC_ORIGIN", "");
    const localOrigin = "https://127.0.0.1:3100";
    const incoming = new NextRequest(localOrigin + "/api/server-access", { method: "POST", headers: { Host: "127.0.0.1:3100", Origin: localOrigin, "Content-Type": "application/json" }, body: JSON.stringify({ key: accessKey }) });
    const response = await POST(incoming);
    expect(response.status).toBe(200);
    expect(response.headers.get("set-cookie")).toContain("__Host-jlb-access=");
    expect(response.headers.get("set-cookie")).toContain("Secure");
  });

  it.each(["http://localhost:3100", "http://127.0.0.1:3101", "https://127.0.0.1:3100"])("does not treat a different loopback origin as equivalent: %s", async (requestOrigin) => {
    vi.stubEnv("JLB_PUBLIC_ORIGIN", "");
    const incoming = new NextRequest("http://127.0.0.1:3100/api/server-access", { method: "POST", headers: { Host: "127.0.0.1:3100", Origin: requestOrigin, "Content-Type": "application/json" }, body: JSON.stringify({ key: accessKey }) });
    expect((await POST(incoming)).status).toBe(403);
  });

  it.each(["public.example.test", "0.0.0.0:3100", "", "user@localhost:3100", "localhost:3100/", "localhost:3100/path", "localhost:3100?query", "localhost:3100#fragment", "localhost:3100\\path", "localhost:70000"])("fails closed on a present unsafe Host even if Next's URL is localhost: %s", async (host) => {
    vi.stubEnv("JLB_PUBLIC_ORIGIN", "");
    const incoming = new NextRequest("http://localhost:3100/api/server-access", { method: "POST", headers: { Host: host, Origin: "http://localhost:3100", "Content-Type": "application/json" }, body: JSON.stringify({ key: accessKey }) });
    expect((await POST(incoming)).status).toBe(503);
    expect(await GET(incoming).json()).toEqual({ configured: false, authorized: false });
  });

  it("does not use X-Forwarded-Host as an origin authority", async () => {
    vi.stubEnv("JLB_PUBLIC_ORIGIN", "");
    const forwarded = request("POST", accessKey, { Host: "public.example.test", "X-Forwarded-Host": "localhost:3100", Origin: "http://localhost:3100" });
    expect((await POST(forwarded)).status).toBe(503);
    const local = new NextRequest("http://127.0.0.1:3100/api/server-access", { method: "POST", headers: { Host: "127.0.0.1:3100", "X-Forwarded-Host": "foreign.example.test", Origin: "http://127.0.0.1:3100", "Content-Type": "application/json" }, body: JSON.stringify({ key: accessKey }) });
    expect((await POST(local)).status).toBe(200);
  });

  it("falls back to a loopback request URL only when Host is absent", async () => {
    vi.stubEnv("JLB_PUBLIC_ORIGIN", "");
    const incoming = new Request("http://localhost:3100/api/server-access", { method: "POST", headers: { Origin: "http://localhost:3100", "Content-Type": "application/json" }, body: JSON.stringify({ key: accessKey }) });
    expect((await POST(incoming)).status).toBe(200);
  });

  it.each(["https://other.example.test", "null", ""])("rejects foreign/missing Origin %s before unlocking", async (value) => {
    expect((await POST(request("POST", accessKey, { Origin: value }))).status).toBe(403);
  });

  it("rejects an incorrect key without echoing credentials", async () => {
    const secret = randomBytes(32).toString("hex");
    const response = await POST(request("POST", secret));
    expect(response.status).toBe(401);
    expect(response.headers.has("set-cookie")).toBe(false);
    expect(await response.text()).not.toContain(secret);
  });

  it("issues a signed, expiring, host-only secure HttpOnly cookie and authorizes requests", async () => {
    const response = await POST(request());
    expect(response.status).toBe(200);
    const setCookie = response.headers.get("set-cookie");
    expect(setCookie).toContain("__Host-jlb-access=");
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("SameSite=Strict");
    expect(setCookie).toContain("Secure");
    expect(setCookie).toContain("Max-Age=" + ACCESS_SESSION_SECONDS);
    expect(setCookie).not.toContain("Domain=");
    const headers = new Headers({ Origin: origin, Cookie: setCookie?.split(";")[0] ?? "" });
    expect(serverAccessStatus(headers)).toEqual({ configured: true, authorized: true });
    await expect(auth(new Request(origin + "/api/ai/generate", { method: "POST", headers }))).resolves.toBeUndefined();
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  it("rejects a session on another origin, after secret rotation, or after expiry", () => {
    const value = createAccessSession(origin, accessKey);
    expect(verifyAccessSession(value, "https://another.example.test", accessKey)).toBe(false);
    expect(verifyAccessSession(value, origin, "rotated-" + accessKey)).toBe(false);
    vi.setSystemTime(now + ACCESS_SESSION_SECONDS * 1000);
    expect(verifyAccessSession(value, origin, accessKey)).toBe(false);
  });

  it("rejects tampered, malformed and ambiguous cookies", async () => {
    const value = createAccessSession(origin, accessKey);
    const [expires, nonce, signature] = value.split(".");
    for (const invalid of ["", "forged", [Number(expires) + 60, nonce, signature].join("."), value + ".extra"]) {
      await expect(auth(new Request(origin, { method: "POST", headers: authorizedHeaders(invalid) }))).rejects.toMatchObject({ status: 401 });
    }
    const headers = authorizedHeaders(value);
    headers.set("cookie", headers.get("cookie") + "; " + headers.get("cookie"));
    await expect(auth(new Request(origin, { method: "POST", headers }))).rejects.toMatchObject({ status: 401 });
  });

  it("rejects cross-origin calls even with a valid session", async () => {
    const headers = authorizedHeaders();
    headers.set("origin", "https://other.example.test");
    await expect(auth(new Request(origin, { method: "POST", headers }))).rejects.toMatchObject({ status: 403 });
  });

  it("bounds login attempts without trusting client-supplied forwarding headers", async () => {
    for (let attempt = 0; attempt < 20; attempt++) {
      expect((await POST(request("POST", "incorrect", { "X-Forwarded-For": "192.0.2." + attempt }))).status).toBe(401);
    }
    const blocked = await POST(request());
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBe("60");
    vi.setSystemTime(now + 60_000);
    expect((await POST(request())).status).toBe(200);
  });

  it("rejects oversized or malformed login bodies", async () => {
    expect((await POST(request("POST", "x".repeat(9 * 1024)))).status).toBe(413);
    const invalid = new Request(origin, { method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: "{" });
    expect((await POST(invalid)).status).toBe(400);
  });

  it("clears the cookie only for same-origin logout requests", () => {
    expect(DELETE(request("DELETE", "", { Origin: "https://other.example.test" })).status).toBe(403);
    const response = DELETE(request("DELETE"));
    expect(response.status).toBe(200);
    expect(response.headers.get("set-cookie")).toContain("Max-Age=0");
  });
});
