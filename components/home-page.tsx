import {About,Philosophy,Process,Footer} from "@/components/studio-sections";
import Site from "@/components/site";
import {SearchDirectory} from "@/components/search-pages";
import {languageUrls} from "@/lib/i18n";
import { business } from "@/lib/content";
import { description, siteUrl } from "@/lib/seo";
import {malayalamDescription,type Locale} from "@/lib/i18n";

export default function HomePage({locale}:{locale:Locale}) {
  const businessId = new URL("#business",siteUrl).href;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FurnitureStore", "@id": businessId, name: business.name, url: siteUrl.href,
        description:locale==="ml"?malayalamDescription:description, telephone: business.tel, hasMap: business.maps,
        logo: new URL("/icons/srishty-512.png",siteUrl).href,
        image: new URL("/interior-design-preview.jpg",siteUrl).href,
        address: { "@type": "PostalAddress", streetAddress: "Kottapady P.O.", addressLocality: "Kothamangalam", addressRegion: "Kerala", addressCountry: "IN" },
      },
      { "@type": "Service", name: "Furniture and interior design", serviceType: "Furniture and interior design", provider: { "@id": businessId } },
      { "@type": "WebSite", "@id": new URL("#website",siteUrl).href, name: business.name, alternateName: ["Srishty","സൃഷ്ടി ഇന്റീരിയേഴ്സ്"], url: siteUrl.href, publisher: {"@id":businessId}, inLanguage:["en-IN","ml-IN"] },
      { "@type": "WebPage", "@id": (locale==="ml"?languageUrls["ml-IN"]:languageUrls["en-IN"])+"#webpage", url:locale==="ml"?languageUrls["ml-IN"]:languageUrls["en-IN"], name:business.name, inLanguage:locale==="ml"?"ml-IN":"en-IN", isPartOf:{"@id":new URL("#website",siteUrl).href}, about:{"@id":businessId} },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/><Site key={locale} locale={locale} about={<About locale={locale}/>} philosophy={<Philosophy locale={locale}/>} process={<Process locale={locale}/>} footer={<><SearchDirectory locale={locale}/><Footer locale={locale}/></>}/></>;
}
