import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/content";
export function generateStaticParams() { return locales.map(locale => ({ locale })); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; if (!locales.includes(locale as Locale)) return {}; const l = locale as Locale; const localeTag = l === "pt-br" ? "pt-BR" : l; return { alternates: { canonical: `/${l}`, languages: { "pt-BR": "/pt-br", en: "/en", es: "/es", "x-default": "/pt-br" } }, openGraph: { locale: localeTag, type: "website", siteName: "KALVEX SYSTEMS" } }; }
export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) { const { locale } = await params; if (!locales.includes(locale as Locale)) notFound(); return children; }
