import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true produces a static export for GitHub Pages (see .github/workflows/deploy-pages.yml):
 * HTML + assets in ./out, served from the repository sub-path, with the enquiry server action
 * replaced by a browser-side submit. Without the flag this is a normal Next.js server build.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? (process.env.PAGES_BASE_PATH ?? "/Elderly-Home-Mobile-") : "";

const nextConfig: NextConfig = {
  // Not supported with `output: "export"`; the home page is fully static either way.
  cacheComponents: !isPages,
  partialPrefetching: !isPages,
  ...(isPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        // GitHub Pages has no image optimiser; files are served as built.
        images: { unoptimized: true },
      }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
    ...(isPages ? { resolveAlias: { "@/app/actions/enquiry": "./src/app/actions/enquiry.static.ts" } } : {}),
  },
};

export default nextConfig;
