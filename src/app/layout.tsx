import type { Metadata } from "next";
import { headers } from "next/headers";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";
import "./product-media.css";
export const metadata: Metadata = { metadataBase: new URL(getSiteUrl()), title: "KALVEX SYSTEMS | WAVELOCK", description: "WAVELOCK RF signal isolation system by KALVEX SYSTEMS.", icons: { icon: "/icons/favicon.svg" } };
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { const requestHeaders = await headers(); const locale = requestHeaders.get("x-site-locale") || "pt-BR"; return <html lang={locale}><body>{children}</body></html>; }
