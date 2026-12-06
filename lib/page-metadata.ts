import type { Metadata } from "next";
import { siteUrl } from "./seo";
import { localePath, pageLanguages } from "./search-pages";
import type { Locale } from "./i18n";

export function searchMetadata(locale:Locale,path:string,name:string,description:string,image="/interior-design-preview.jpg"):Metadata {
  const title = locale==="ml" ? name+" | സൃഷ്ടി ഇന്റീരിയേഴ്സ്" : name+" | Srishty Interiors";
  const url=new URL(localePath(locale,path),siteUrl).href;
  return {title,description,alternates:{canonical:url,languages:pageLanguages(path)},
    openGraph:{title,description,url,type:"website",siteName:"Srishty Interiors",locale:locale==="ml"?"ml_IN":"en_IN",alternateLocale:[locale==="ml"?"en_IN":"ml_IN"],images:[{url:image,alt:name}]},
    twitter:{card:"summary_large_image",title,description,images:[image]}};
}
