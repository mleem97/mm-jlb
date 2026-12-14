import { createSerwistRoute } from "@serwist/turbopack";

// This route is generated at build time. Give the offline document a new
// revision for every build, including Docker builds without a .git directory.
const revision = crypto.randomUUID();
const serwist = createSerwistRoute({
  swSrc: "app/sw.ts",
  useNativeEsbuild: true,
  additionalPrecacheEntries: [{ url: "/offline", revision }],
});

export const dynamic = "force-static";
export const dynamicParams = false;
export const revalidate = false;
export const generateStaticParams = serwist.generateStaticParams;

export async function GET(request: Request, context: { params: Promise<{ path: string }> }) {
  const response = await serwist.GET(request, context);
  // The URL is stable across deployments; proxies must revalidate the worker.
  response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return response;
}
