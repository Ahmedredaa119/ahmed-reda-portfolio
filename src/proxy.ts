import { NextResponse, type NextRequest } from "next/server";

/** Sends visitors without a language in the URL to /ar or /en. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (/^\/(en|ar)(\/|$)/.test(pathname)) return;
  const prefersArabic = /^\s*ar\b/i.test(request.headers.get("accept-language") ?? "");
  const url = request.nextUrl.clone();
  url.pathname = `/${prefersArabic ? "ar" : "en"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|.*\\..*).*)"] };
