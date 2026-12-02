import type { NextConfig } from "next";
const config: NextConfig = { images: { remotePatterns: [{ protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" }], formats: ["image/avif", "image/webp"] }, poweredByHeader: false,
  async headers() {
    return [{ source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, must-revalidate" }] }];
  } };
export default config;
