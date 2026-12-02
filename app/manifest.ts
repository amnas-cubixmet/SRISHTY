import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Srishty Interiors",
    short_name: "Srishty",
    description: "Furniture and interior design in Kothamangalam, Kerala.",
    lang: "en-IN",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F5F0E7",
    theme_color: "#63432F",
    icons: [
      { src: "/icons/srishty-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/srishty-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/srishty-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
