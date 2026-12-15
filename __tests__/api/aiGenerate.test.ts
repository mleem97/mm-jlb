// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/ai/generate/route";
import { createAccessSession, accessCookieName } from "@/lib/security/accessSession";

const origin = "http://localhost";
const accessKey = "test-access-key-".repeat(4);

function authorizationHeaders() {
  return { Origin: origin, Cookie: accessCookieName(origin) + "=" + createAccessSession(origin, accessKey) };
}

const fetchMock = vi.fn<typeof fetch>();
const validRequest = {
  provider: "ollama",
  model: "llama3.3",
  apiKey: "",
  baseURL: "http://ollama.internal:11434/v1",
  systemPrompt: "Antworte kurz.",
  userPrompt: "Hallo",
};

function request(data: unknown) {
  return new Request("http://localhost/api/ai/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authorizationHeaders() },
    body: JSON.stringify(data),
  });
}

function completionResponse() {
  return Response.json({
    id: "test-completion",
    object: "chat.completion",
    created: 1,
    model: "test-model",
    choices: [{ index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
    usage: { prompt_tokens: 4, completion_tokens: 1, total_tokens: 5 },
  });
}

function completionStreamResponse() {
  const chunks = [
    { id: "test-completion", model: "test-model", created: 1, choices: [{ index: 0, delta: { role: "assistant", content: "OK" }, finish_reason: null }] },
    { id: "test-completion", model: "test-model", created: 1, choices: [{ index: 0, delta: {}, finish_reason: "stop" }], usage: { prompt_tokens: 4, completion_tokens: 1, total_tokens: 5 } },
  ];
  return new Response(`${chunks.map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`).join("")}data: [DONE]\n\n`, {
    headers: { "Content-Type": "text/event-stream" },
  });
}

beforeEach(() => {
  vi.stubEnv("JLB_SERVER_ACCESS_KEY", accessKey);
  vi.stubEnv("JLB_PUBLIC_ORIGIN", origin);
  fetchMock.mockReset();
  fetchMock.mockRejectedValue(new Error("Unexpected provider request"));
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("AI request validation", () => {
  it("rejects an unauthenticated request before contacting any provider", async () => {
    const unauthenticated = request(validRequest);
    unauthenticated.headers.delete("Cookie");
    expect((await POST(unauthenticated)).status).toBe(401);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a foreign origin even with a session cookie", async () => {
    const crossOrigin = request(validRequest);
    crossOrigin.headers.set("Origin", "https://other.example.test");
    expect((await POST(crossOrigin)).status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    ["null", null],
    ["array", []],
    ["unknown provider", { ...validRequest, provider: "unknown" }],
    ["invalid model type", { ...validRequest, model: 42 }],
    ["missing hosted key", { ...validRequest, provider: "openai", apiKey: "" }],
    ["oversized prompt", { ...validRequest, userPrompt: "x".repeat(64_001) }],
    ["unsupported URL scheme", { ...validRequest, baseURL: "file:///etc/passwd" }],
    ["URL credentials", { ...validRequest, baseURL: "http://user:password@localhost:11434/v1" }],
  ])("rejects %s before calling a provider", async (_name, body) => {
    const response = await POST(request(body));
    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 400 for malformed JSON instead of an internal server error", async () => {
    const response = await POST(new Request("http://localhost/api/ai/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authorizationHeaders() },
      body: "{",
    }));
    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("enforces the actual request size even without a Content-Length header", async () => {
    const oversized = request({ ...validRequest, userPrompt: "x".repeat(256 * 1024) });
    expect(oversized.headers.get("content-length")).toBeNull();
    const response = await POST(oversized);
    expect(response.status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("AI provider compatibility and error handling", () => {
  it.each([
    { provider: "ollama", baseURL: "http://ollama.internal:11434/v1", apiKey: "", url: "http://ollama.internal:11434/v1/chat/completions" },
    { provider: "perplexity", baseURL: "", apiKey: "test-key", url: "https://api.perplexity.ai/chat/completions" },
    { provider: "kimi", baseURL: "", apiKey: "test-key", url: "https://api.moonshot.cn/v1/chat/completions" },
  ])("uses Chat Completions for $provider", async ({ provider, baseURL, apiKey, url }) => {
    fetchMock.mockResolvedValue(completionResponse());
    const response = await POST(request({ ...validRequest, provider, baseURL, apiKey, mode: "test" }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    expect(fetchMock).toHaveBeenCalledWith(url, expect.any(Object));
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  it("streams an error-aware protocol and allows a local provider without an API key", async () => {
    fetchMock.mockResolvedValue(completionStreamResponse());
    const response = await POST(request(validRequest));
    const text = await response.text();
    expect(response.headers.get("Content-Type")).toContain("text/event-stream");
    expect(text).toContain('"type":"text-delta"');
    expect(text).toContain('"delta":"OK"');
    expect(text).not.toContain('"type":"error"');
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  it("does not report a rejected key as a successful connection test or expose the provider error", async () => {
    fetchMock.mockResolvedValue(Response.json({
      error: { message: "invalid_api_key sk-private-test-value", type: "authentication_error" },
    }, { status: 401 }));
    const response = await POST(request({ ...validRequest, provider: "openai", apiKey: "sk-private-test-value", mode: "test" }));
    const body = await response.text();
    expect(response.status).toBe(401);
    expect(body).toContain("API-Key ungültig");
    expect(body).not.toContain("sk-private-test-value");
    const providerBody = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    expect(providerBody.store).toBe(false);
  });

  it("forwards provider failures as sanitized stream error events", async () => {
    fetchMock.mockResolvedValue(Response.json({
      error: { message: "invalid_api_key sk-private-test-value", type: "authentication_error" },
    }, { status: 401 }));
    const response = await POST(request({ ...validRequest, provider: "openai", apiKey: "sk-private-test-value" }));
    const body = await response.text();
    expect(body).toContain('"type":"error"');
    expect(body).toContain("API-Key ungültig");
    expect(body).not.toContain("sk-private-test-value");
    expect(body).not.toContain('"type":"text-delta"');
  });
});
