import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/cormorant-garamond";
import "./globals.css";
const domain = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
 ...(domain ? {metadataBase:new URL(domain)} : {}),
 title:"Srishty Interiors | Furniture & Interior Design in Kothamangalam",
 description:"Discover furniture and interior design inspiration with Srishty Interiors, Kottapady, Kothamangalam, Ernakulam. Contact us to discuss your space.",
 openGraph:{title:"Srishty Interiors | Designed for Living",description:"Thoughtful furniture and interiors in Kothamangalam, Kerala.",type:"website",locale:"en_IN",siteName:"Srishty Interiors",...(domain?{url:domain}:{})},
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
