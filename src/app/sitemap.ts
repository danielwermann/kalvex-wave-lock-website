import type { MetadataRoute } from "next";
import { locales, pagePath } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return locales.flatMap(locale =>
    (["home", "product", "contact"] as const).map(page => ({
      url: `${base}${pagePath(locale, page)}`,
      alternates: {
        languages: {
          "pt-BR": `${base}${pagePath("pt-br", page)}`,
          en: `${base}${pagePath("en", page)}`,
          es: `${base}${pagePath("es", page)}`,
          "x-default": `${base}${pagePath("pt-br", page)}`,
        },
      },
    })),
  );
}
