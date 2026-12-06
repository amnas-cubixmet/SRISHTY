import type { MetadataRoute } from "next";
import { languageUrls } from "@/lib/i18n";
import { catalogue } from "@/lib/catalogue";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const images = catalogue.map(({ id }) =>
    new URL(`/images/furniture/catalogue/${id}.webp`, siteUrl).href
  );
  return [languageUrls["en-IN"], languageUrls["ml-IN"]].map(url => ({
    url, images, alternates: { languages: languageUrls },
  }));
}
