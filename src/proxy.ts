import { NextRequest, NextResponse } from "next/server";
export function proxy(request: NextRequest) { const locale = request.nextUrl.pathname.split("/")[1]; const headers = new Headers(request.headers); headers.set("x-site-locale", locale === "en" ? "en" : locale === "es" ? "es" : "pt-BR"); return NextResponse.next({ request: { headers } }); }
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|images|brand|icons).*)"] };
