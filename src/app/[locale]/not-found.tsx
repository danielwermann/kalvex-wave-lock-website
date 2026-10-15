import Link from "next/link";
import { headers } from "next/headers";
export default async function LocalizedNotFound() {
  const locale = (await headers()).get("x-site-locale") || "pt-BR";
  const copy = locale === "es"
    ? { title: "Página no encontrada", text: "La página solicitada no está disponible.", link: "Volver al inicio" }
    : locale === "en"
      ? { title: "Page not found", text: "The page you requested is unavailable.", link: "Return home" }
      : { title: "Página não encontrada", text: "A página solicitada não está disponível.", link: "Voltar ao início" };
  const root = locale === "es" ? "/es" : locale === "en" ? "/en" : "/pt-br";
  return <main className="product-page-hero"><div className="wrap"><span className="eyebrow">KALVEX SYSTEMS</span><h1>{copy.title}</h1><p>{copy.text}</p><Link className="button" href={root}>{copy.link} →</Link></div></main>;
}
