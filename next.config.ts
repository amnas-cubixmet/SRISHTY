import type { NextConfig } from "next";
import hero from "./lib/hero.json";

const widths = Object.keys(hero.variants).map(Number);
const config: NextConfig = {
  images: {
    deviceSizes: widths,
    imageSizes: [160, 240],
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async redirects() {
    return ["srishty.shop","srishty.vercel.app"].map(host=>({
      source:"/:path*", has:[{type:"host" as const,value:host.replaceAll(".","\\\\.")}],
      destination:"https://www.srishty.shop/:path*", permanent:true,
    }));
  },
  async headers() {
    return [
      ...(process.env.VERCEL_ENV==="preview"?[{source:"/:path*",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]}]:[]),
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, must-revalidate" }] },
      { source: "/hero/:file", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};
export default config;
