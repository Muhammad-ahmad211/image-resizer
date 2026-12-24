import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Blog posts are read from disk when a scheduled post is first rendered,
  // so ship the Markdown with every server function.
  outputFileTracingIncludes: {
    "/*": ["./content/blog/**/*.md"],
  },
};

export default nextConfig;
