"use client";

import type { AIConfig } from "./config";

/** Test the configured provider only after the user explicitly requests it. */
export async function testAIConnection(config: AIConfig): Promise<void> {
  const response = await fetch("/api/ai/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...config, mode: "test", systemPrompt: "Antworte nur mit: OK", userPrompt: "Test" }),
  });
  if (!response.ok) {
    const data: unknown = await response.json().catch(() => null);
    const message = data && typeof data === "object" && "error" in data && typeof data.error === "string"
      ? data.error : "Der KI-Anbieter konnte nicht erreicht werden.";
    throw new Error(message);
  }
  const data: unknown = await response.json();
  if (data && typeof data === "object" && "success" in data && data.success === true) return;
  throw new Error("Der KI-Anbieter hat den Verbindungstest nicht bestätigt.");
}
