import Site from "@/components/site";
import {business} from "@/lib/content";
import {imageSources} from "@/lib/images";
export default function Page(){const schema={"@context":"https://schema.org","@type":"LocalBusiness",name:business.name,telephone:business.tel,address:{"@type":"PostalAddress",streetAddress:"Kottapady P.O.",addressLocality:"Kothamangalam",addressRegion:"Kerala",addressCountry:"IN"},hasMap:business.maps,...(process.env.NEXT_PUBLIC_SITE_URL?{url:process.env.NEXT_PUBLIC_SITE_URL}:{})};
return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><Site sources={imageSources()}/></>}
