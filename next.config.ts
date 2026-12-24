import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  poweredByHeader: false,
  // não gerar AGENTS.md / lembretes de upgrade no `next dev`
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
