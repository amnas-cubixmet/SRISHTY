import type { Metadata, Viewport } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/cormorant-garamond";
import "./globals.css";
import { AppLifecycle } from "@/components/app-lifecycle";

export const viewport: Viewport = { themeColor: "#63432F", viewportFit: "cover" };
const domain = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
 ...(domain ? {metadataBase:new URL(domain)} : {}),
 title:"Srishty Interiors | Furniture & Interior Design",
 applicationName: "Srishty Interiors",
 appleWebApp: { capable: true, title: "Srishty", statusBarStyle: "default" },
 icons: { icon: "/favicon.ico", apple: [{ url: "/icons/srishty-180.png", sizes: "180x180" }] },
 description:"Discover furniture and interior design inspiration with Srishty Interiors, Kottapady, Kothamangalam, Ernakulam. Contact us to discuss your space.",
 openGraph:{title:"Srishty Interiors | Designed for Living",description:"Thoughtful furniture and interiors in Kothamangalam, Kerala.",type:"website",locale:"en_IN",siteName:"Srishty Interiors",...(domain?{url:domain}:{})},
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}<AppLifecycle/></body></html>}
