import type {MetadataRoute} from "next";
import {languageUrls} from "@/lib/i18n";
export default function sitemap():MetadataRoute.Sitemap {return [languageUrls["en-IN"],languageUrls["ml-IN"]].map(url=>({url,alternates:{languages:languageUrls}}));}
