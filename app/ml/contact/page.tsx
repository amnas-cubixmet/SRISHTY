import { InformationSearchPage } from "@/components/search-pages";
import { informationPages } from "@/lib/search-pages";
import { searchMetadata } from "@/lib/page-metadata";
const copy=informationPages["contact"];
export const metadata=searchMetadata("ml","/contact",copy.name.ml,copy.intro.ml);
export default function Page(){return <InformationSearchPage locale="ml" slug="contact"/>;}
