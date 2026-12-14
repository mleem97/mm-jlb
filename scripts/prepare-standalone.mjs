import { access, cp } from "node:fs/promises";

// Next.js deliberately omits public/ and .next/static from standalone output.
// Include both so local production runs and Docker use the same complete app.
const output = new URL("../.next/standalone/", import.meta.url);
await access(new URL("server.js", output));
await cp(new URL("../public/", import.meta.url), new URL("public/", output), {
  recursive: true,
});
await cp(new URL("../.next/static/", import.meta.url), new URL(".next/static/", output), {
  recursive: true,
});
