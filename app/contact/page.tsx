import { InformationSearchPage } from "@/components/search-pages";
import { informationPages } from "@/lib/search-pages";
import { searchMetadata } from "@/lib/page-metadata";
const copy=informationPages["contact"];
export const metadata=searchMetadata("en","/contact",copy.name.en,copy.intro.en);
export default function Page(){return <InformationSearchPage locale="en" slug="contact"/>;}
