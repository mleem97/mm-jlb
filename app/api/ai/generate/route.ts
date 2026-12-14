import {
  APICallError,
  createUIMessageStreamResponse,
  generateText,
  streamText,
  toUIMessageStream,
} from "ai";
import { z } from "zod";
import { createAIModel } from "@/lib/ai/providers";

const MAX_REQUEST_BYTES = 256 * 1024;
const responseHeaders = { "Cache-Control": "no-store" };

const requestSchema = z.object({
  provider: z.enum(["openai", "anthropic", "google", "ollama", "perplexity", "kimi"]),
  apiKey: z.string().trim().max(4096).default(""),
  model: z.string().trim().min(1).max(200),
  baseURL: z.string().trim().max(2048).default(""),
  systemPrompt: z.string().trim().min(1).max(16_000),
  userPrompt: z.string().trim().min(1).max(64_000),
  mode: z.enum(["generate", "test"]).default("generate"),
}).superRefine((request, context) => {
  if (request.provider !== "ollama" && !request.apiKey) {
    context.addIssue({ code: "custom", path: ["apiKey"], message: "API-Key fehlt." });
  }
  if (request.provider === "ollama" && request.baseURL) {
    try {
      const url = new URL(request.baseURL);
      if (!(["http:", "https:"].includes(url.protocol)) || url.username || url.password || url.search || url.hash) {
        throw new Error("Invalid base URL");
      }
    } catch {
      context.addIssue({ code: "custom", path: ["baseURL"], message: "Ungültige Ollama-Adresse." });
    }
  }
});

class RequestBodyError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function readRequestBody(req: Request): Promise<unknown> {
  if (!/^application\/json\b/i.test(req.headers.get("content-type") ?? "")) {
    throw new RequestBodyError("Die Anfrage muss JSON enthalten.", 415);
  }
  if (Number(req.headers.get("content-length")) > MAX_REQUEST_BYTES) {
    throw new RequestBodyError("Die Anfrage ist zu groß (maximal 256 KiB).", 413);
  }
  if (!req.body) throw new RequestBodyError("Die Anfrage enthält kein gültiges JSON.", 400);

  // Enforce the limit for chunked bodies too, before allocating the full JSON string.
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_REQUEST_BYTES) {
        await reader.cancel();
        throw new RequestBodyError("Die Anfrage ist zu groß (maximal 256 KiB).", 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new RequestBodyError("Die Anfrage enthält kein gültiges JSON.", 400);
  }
}

function safeProviderError(error: unknown): { error: string; status: number } {
  if (APICallError.isInstance(error)) {
    if (error.statusCode === 401 || error.statusCode === 403) {
      return { error: "API-Key ungültig oder ohne Zugriff auf dieses Modell.", status: 401 };
    }
    if (error.statusCode === 429) {
      return { error: "Zu viele Anfragen. Bitte warte einen Moment und versuche es erneut.", status: 429 };
    }
    if ([400, 404, 422].includes(error.statusCode ?? 0)) {
      return { error: "Bitte prüfe das gewählte Modell und die Anbieter-Einstellungen.", status: 400 };
    }
  }
  if (error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError")) {
    return { error: "Die KI-Anfrage wurde abgebrochen oder hat zu lange gedauert.", status: 408 };
  }
  return { error: "Der KI-Anbieter konnte die Anfrage nicht verarbeiten. Bitte versuche es später erneut.", status: 502 };
}

export async function POST(req: Request) {
  try {
    const parsed = requestSchema.safeParse(await readRequestBody(req));
    if (!parsed.success) {
      return Response.json(
        { error: "Ungültige KI-Anfrage. Bitte prüfe Anbieter, Modell, API-Key, Adresse und Eingabetexte." },
        { status: 400, headers: responseHeaders },
      );
    }
    const { provider, apiKey, model, baseURL, systemPrompt, userPrompt, mode } = parsed.data;
    const options = {
      model: createAIModel({ provider, apiKey, model, baseURL }),
      instructions: systemPrompt,
      prompt: userPrompt,
      abortSignal: AbortSignal.any([req.signal, AbortSignal.timeout(300_000)]),
      maxRetries: 0,
      providerOptions: provider === "openai" ? { openai: { store: false } } : undefined,
    };

    if (mode === "test") {
      // Await the provider so a later stream error cannot look like a valid key.
      await generateText({ ...options, maxOutputTokens: 128 });
      return Response.json({ success: true }, { headers: responseHeaders });
    }

    const result = streamText({
      ...options,
      maxOutputTokens: 4096,
      // Provider errors can contain prompts or credentials; only send safe messages below.
      onError: () => undefined,
    });
    return createUIMessageStreamResponse({
      headers: responseHeaders,
      stream: toUIMessageStream({
        stream: result.stream,
        sendReasoning: false,
        onError: (error) => safeProviderError(error).error,
      }),
    });
  } catch (error) {
    const failure = error instanceof RequestBodyError
      ? { error: error.message, status: error.status }
      : safeProviderError(error);
    return Response.json({ error: failure.error }, { status: failure.status, headers: responseHeaders });
  }
}
