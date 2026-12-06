import {About,Philosophy,Process,Footer} from "@/components/studio-sections";
import Site from "@/components/site";
import { business } from "@/lib/content";
import { description, siteUrl } from "@/lib/seo";
import {malayalamDescription,type Locale} from "@/lib/i18n";

export default function HomePage({locale}:{locale:Locale}) {
  const businessId = new URL("#business",siteUrl).href;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": new URL("#website", siteUrl).href,
        name: business.name, url: siteUrl.href, inLanguage: ["en-IN", "ml-IN"],
        publisher: { "@id": businessId } },
      {
        "@type": ["FurnitureStore", "Organization"], "@id": businessId, name: business.name, url: siteUrl.href,
        description:locale==="ml"?malayalamDescription:description, telephone: business.tel, hasMap: business.maps,
        logo: { "@type": "ImageObject", url: new URL("/icons/srishty-512.png",siteUrl).href, width: 512, height: 512 },
        image: new URL("/interior-design-preview.jpg",siteUrl).href,
        address: { "@type": "PostalAddress", streetAddress: "Kottapady P.O.", addressLocality: "Kothamangalam", addressRegion: "Kerala", addressCountry: "IN" },
      },
      { "@type": "Service", name: "Furniture and interior design", serviceType: "Furniture and interior design", provider: { "@id": businessId } },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/><Site key={locale} locale={locale} about={<About locale={locale}/>} philosophy={<Philosophy locale={locale}/>} process={<Process locale={locale}/>} footer={<Footer locale={locale}/>}/></>;
}
