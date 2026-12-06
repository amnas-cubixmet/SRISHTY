import { notFound } from "next/navigation";
import { FurnitureSearchPage } from "@/components/search-pages";
import { furnitureCopy, furnitureParams } from "@/lib/search-pages";
import { searchMetadata } from "@/lib/page-metadata";
type Props={params:Promise<{slug?:string[]}>};
export function generateStaticParams(){return furnitureParams();}
export const dynamicParams=false;
export async function generateMetadata({params}:Props){const {slug}=await params;const copy=furnitureCopy("ml",slug);if(!copy)notFound();return searchMetadata("ml",copy.path,copy.name,copy.intro);}
export default async function Page({params}:Props){const {slug}=await params;return <FurnitureSearchPage locale="ml" slug={slug}/>;}
