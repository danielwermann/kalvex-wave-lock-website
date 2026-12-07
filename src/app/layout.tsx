import type { Metadata, Viewport } from "next";
import { empresa } from "@/lib/empresa";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const title = "KALVEX | Computadores, peças e periféricos para empresas";
const description = `Revenda de computadores empresariais, notebooks, peças e periféricos para empresas e órgãos públicos. ${empresa.cidade}/${empresa.uf}.`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title,
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/icons/favicon.svg" },
  openGraph: { title, description, locale: "pt_BR", type: "website", siteName: "KALVEX" },
};

export const viewport: Viewport = { themeColor: "#0b0f13" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
