import type { MetadataRoute } from "next";
import { searchPaths,pageLanguages } from "@/lib/search-pages";
export default function sitemap():MetadataRoute.Sitemap {
  return searchPaths.flatMap(path=>{const languages=pageLanguages(path);return [languages["en-IN"],languages["ml-IN"]].map(url=>({url,alternates:{languages}}));});
}
