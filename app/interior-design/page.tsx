import { InformationSearchPage } from "@/components/search-pages";
import { informationPages } from "@/lib/search-pages";
import { searchMetadata } from "@/lib/page-metadata";
const copy=informationPages["interior-design"];
export const metadata=searchMetadata("en","/interior-design",copy.name.en,copy.intro.en);
export default function Page(){return <InformationSearchPage locale="en" slug="interior-design"/>;}
