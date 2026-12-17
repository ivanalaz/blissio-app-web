import path from "node:path";
import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

// Pin Turbopack to this app folder so `tailwindcss` resolves from `web/node_modules`
// when the repo root (`blissio-app`) has no package.json / node_modules.
const appRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Next 16 requires an explicit allowlist; 90 is used by the hero background,
    // where q75 re-encoding of an already-compressed source was visibly soft.
    qualities: [75, 90],
  },
  async redirects() {
    return [
      {
        source: "/project567/privacy",
        destination: "/en/project567/privacy",
        permanent: false,
      },
      {
        source: "/project567/terms",
        destination: "/en/project567/terms",
        permanent: false,
      },
      {
        source: "/project567/delete-account",
        destination: "/en/project567/delete-account",
        permanent: false,
      },
    ];
  },
  turbopack: {
    root: appRoot,
    // PostCSS can resolve from the repo root in a folder layout like `blissio-app/web/`;
    // force these packages to `web/node_modules` explicitly.
    resolveAlias: {
      tailwindcss: path.join(appRoot, "node_modules/tailwindcss"),
      "@tailwindcss/postcss": path.join(appRoot, "node_modules/@tailwindcss/postcss"),
    },
  },
};

export default nextConfig;
