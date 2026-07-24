import path from "node:path";
import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=true produces a fully static `out/` for GitHub Pages.
 *
 * In that mode there is no server, so the /api/checkout route cannot exist —
 * the deploy script moves it aside before building. Affiliate link-outs work
 * fine (they're plain anchors); direct Stripe purchases do not. Default builds
 * (STATIC_EXPORT unset) keep the full app, checkout included, for a real host.
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";

// Project Pages live under /<repo>. Override if you attach a custom domain.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // A stray lockfile in the home directory makes Next infer the wrong workspace
  // root; pin it to this project.
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  ...(isStaticExport
    ? {
        output: "export",
        basePath,
        // Image Optimization needs a server; serve originals as-is instead.
        images: { unoptimized: true },
        // Pages serves /foo/ as /foo/index.html.
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
