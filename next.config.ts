import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Both stop `next dev` from writing an AGENTS.md into the repo when an AI agent runs it.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Lets a phone on the home network open the dev server. Without it, scripts are blocked there.
  allowedDevOrigins: ["192.168.*.*"],
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  images: {
    // 90 for project screenshots: thin UI text and lines smear at the default 75
    qualities: [75, 90],
  },
};

export default nextConfig;
