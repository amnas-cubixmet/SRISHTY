import type { Metadata, Viewport } from "next";
import {headers} from "next/headers";
import localFont from "next/font/local";
import "./globals.css";
import "./seo-pages.css";
import { AppLifecycle } from "@/components/app-lifecycle";
import { description, siteUrl, title } from "@/lib/seo";

const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000", variable: "--font-dm", display: "swap",
});
const serif = localFont({
  src: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
  weight: "300 700", variable: "--font-cormorant", display: "swap", preload: false,
});

export const viewport: Viewport = { themeColor: "#63432F", viewportFit: "cover" };
const socialImage = { url: "/interior-design-preview.jpg", width: 1200, height: 630, alt: "Srishty Interiors, Kothamangalam — slatted dining table and matching chairs" };

export const metadata: Metadata = {
  metadataBase: siteUrl, title, description,
  alternates: { canonical: siteUrl.href },
  robots: { index: true, follow: true },
  applicationName: "Srishty Interiors",
  appleWebApp: { capable: true, title: "Srishty", statusBarStyle: "default" },
  icons: { icon: "/favicon.ico", apple: [{ url: "/icons/srishty-180.png", sizes: "180x180" }] },
  openGraph: { title, description, url: siteUrl.href, type: "website", locale: "en_IN", siteName: "Srishty Interiors", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};
export default async function RootLayout({children}:{children:React.ReactNode}) {
  const lang=(await headers()).get("x-srishty-language")==="ml"?"ml-IN":"en-IN";
  return <html lang={lang} suppressHydrationWarning className={[sans.variable,serif.variable].join(" ")}><body>{children}<AppLifecycle/></body></html>;
}
