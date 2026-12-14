export class RequestBodyError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function readBytes(request: Request, maxBytes: number, limitLabel: string): Promise<Uint8Array> {
  const tooLarge = () => new RequestBodyError("Die Anfrage ist zu groß (maximal " + limitLabel + ").", 413);
  if (Number(request.headers.get("content-length")) > maxBytes) throw tooLarge();
  if (!request.body) throw new RequestBodyError("Die Anfrage enthält kein gültiges JSON.", 400);
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw tooLarge();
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
  return bytes;
}

export async function readJsonBody(request: Request, maxBytes: number, limitLabel: string): Promise<unknown> {
  if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) {
    throw new RequestBodyError("Die Anfrage muss JSON enthalten.", 415);
  }
  const bytes = await readBytes(request, maxBytes, limitLabel);
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new RequestBodyError("Die Anfrage enthält kein gültiges JSON.", 400);
  }
}
