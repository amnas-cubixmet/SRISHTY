import { InformationSearchPage } from "@/components/search-pages";
import { informationPages } from "@/lib/search-pages";
import { searchMetadata } from "@/lib/page-metadata";
const copy=informationPages["about"];
export const metadata=searchMetadata("ml","/about",copy.name.ml,copy.intro.ml);
export default function Page(){return <InformationSearchPage locale="ml" slug="about"/>;}
