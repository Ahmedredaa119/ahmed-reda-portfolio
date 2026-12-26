import { NextResponse, type NextRequest } from "next/server";

/** Sends visitors without a language in the URL to the English site. They can switch to Arabic from the header. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (/^\/(en|ar)(\/|$)/.test(pathname)) return;
  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|.*\\..*).*)"] };
