import Image from "next/image";
import type { Locale } from "@/lib/content";
export function Brand({ locale="pt-br" }: { locale?: Locale }) { return <a className="brand" href={`/${locale}`} aria-label="KALVEX SYSTEMS"><Image src="/brand/kalvex-systems.svg" width={34} height={34} alt="" priority/><span>KALVEX<small>SYSTEMS</small></span></a>; }
