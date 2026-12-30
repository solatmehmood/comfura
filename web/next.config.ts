import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static files, so the site runs on any host.
  output: "export",
  // Folder-style URLs (/shop/index.html) work on every static server.
  trailingSlash: true,
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
