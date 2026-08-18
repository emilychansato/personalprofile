import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel's edge already adds Strict-Transport-Security and
  // X-Frame-Options: DENY automatically (confirmed by inspecting live
  // response headers) -- these three fill in the gaps: MIME-sniffing
  // protection, a conservative default referrer policy, and turning off
  // browser features (camera/mic/geolocation/etc.) nothing on this site
  // uses. No custom CSP here yet -- the visitor map alone pulls from
  // several origins (OpenFreeMap tiles, its glyph server), and getting a
  // CSP right for that without silently breaking the map is worth doing
  // as its own deliberate pass, not folded into a general hardening pass.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
