"use client";
import { usePathname } from "next/navigation";
import { getPageKey, localeName, locales, pagePath, type Locale } from "@/lib/content";
export function LanguageNav({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const segments = (pathname ?? "").split("/").filter(Boolean).slice(1);
  const page = getPageKey(locale, segments);
  return <select className="locale" aria-label={label} value={locale} onChange={e => { const target = e.target.value as Locale; window.location.href = pagePath(target, page); }}>{locales.map(item => <option value={item} key={item}>{localeName(item)}</option>)}</select>;
}
