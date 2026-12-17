import type { NextConfig } from "next";

// GitHub Pages serves the site from /<repository name>/, so the deploy workflow
// passes that path in. Locally and in Docker the site lives at the root.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // plain HTML, CSS and JS in the "out" folder
  basePath,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
