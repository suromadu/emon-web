import { NextRequest, NextResponse } from "next/server";

const RESERVED = new Set([
  "www", "api", "admin", "mail", "ftp", "emon", "portal", "tools", "blog",
  "app", "support", "help", "login", "daftar", "status", "docs",
]);

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const url = request.nextUrl.clone();

  // Legacy path format remains available: /u/<subdomain>.
  const pathMatch = url.pathname.match(/^\/u\/([a-z0-9-]{3,30})\/?$/i);
  if (pathMatch) {
    url.pathname = `/p/${pathMatch[1].toLowerCase()}`;
    return NextResponse.rewrite(url);
  }

  // Keep the main domain and reserved hostnames on the main dashboard.
  if (host === "emon.web.id" || host === "www.emon.web.id") {
    return NextResponse.next();
  }

  // Wildcard portfolio hostnames: <sub>.emon.web.id
  if (host.endsWith(".emon.web.id")) {
    const sub = host.slice(0, -".emon.web.id".length);
    if (sub && !sub.includes(".") && !RESERVED.has(sub) && /^[a-z0-9][a-z0-9-]{2,29}$/.test(sub)) {
      url.pathname = `/p/${sub}${url.pathname === "/" ? "" : url.pathname}`;
      return NextResponse.rewrite(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
