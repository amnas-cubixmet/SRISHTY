import { InformationSearchPage } from "@/components/search-pages";
import { informationPages } from "@/lib/search-pages";
import { searchMetadata } from "@/lib/page-metadata";
const copy=informationPages["about"];
export const metadata=searchMetadata("en","/about",copy.name.en,copy.intro.en);
export default function Page(){return <InformationSearchPage locale="en" slug="about"/>;}
