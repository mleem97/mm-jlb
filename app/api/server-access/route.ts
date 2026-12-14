import { z } from "zod";
import { createAccessSession, getAccessKey, matchesAccessKey, serializeAccessCookie } from "@/lib/security/accessSession";
import { RequestBodyError, readJsonBody } from "@/lib/security/requestBody";
import { requireSameOrigin, reserveUnlockAttempt, resolveServerOrigin, ServerAccessError, serverAccessStatus } from "@/lib/security/serverAccess";

export const runtime = "nodejs";
const responseHeaders = { "Cache-Control": "no-store" };
const keySchema = z.strictObject({ key: z.string().min(1).max(4096) });

function failureResponse(error: unknown): Response {
  const failure = error instanceof ServerAccessError || error instanceof RequestBodyError
    ? error : new ServerAccessError("Die Serverfunktionen konnten nicht entsperrt werden.", 500);
  const headers = new Headers(responseHeaders);
  if (failure instanceof ServerAccessError && failure.retryAfter) headers.set("Retry-After", String(failure.retryAfter));
  return Response.json({ error: failure.message }, { status: failure.status, headers });
}

export function GET(request: Request): Response {
  return Response.json(serverAccessStatus(request.headers, request.url), { headers: responseHeaders });
}

export async function POST(request: Request): Promise<Response> {
  try {
    const origin = resolveServerOrigin(request.headers, request.url);
    requireSameOrigin(request.headers, origin);
    const key = getAccessKey();
    if (!key) throw new ServerAccessError("Die Serverfunktionen sind vom Betreiber noch nicht freigeschaltet.", 503);
    reserveUnlockAttempt();
    const parsed = keySchema.safeParse(await readJsonBody(request, 8 * 1024, "8 KiB"));
    if (!parsed.success) throw new ServerAccessError("Bitte gib einen gültigen Zugangsschlüssel ein.", 400);
    if (!matchesAccessKey(parsed.data.key, key)) throw new ServerAccessError("Der Zugangsschlüssel ist ungültig.", 401);
    return Response.json({ configured: true, authorized: true }, {
      headers: { ...responseHeaders, "Set-Cookie": serializeAccessCookie(createAccessSession(origin, key), origin) },
    });
  } catch (error) {
    return failureResponse(error);
  }
}

export function DELETE(request: Request): Response {
  try {
    const origin = resolveServerOrigin(request.headers, request.url);
    requireSameOrigin(request.headers, origin);
    return Response.json({ authorized: false }, {
      headers: { ...responseHeaders, "Set-Cookie": serializeAccessCookie("", origin, 0) },
    });
  } catch (error) {
    return failureResponse(error);
  }
}
