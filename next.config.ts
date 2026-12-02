import type { NextConfig } from "next";
const config: NextConfig = { images: { remotePatterns: [{ protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" }], formats: ["image/avif", "image/webp"] }, poweredByHeader: false };
export default config;
