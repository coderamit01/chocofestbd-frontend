import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { findProtectedRoute, homeFor, isAuthRoute, isSafeRedirect, loginPathFor } from "@/lib/route-guard";
import { getSession } from "@/lib/session";
import { isMissingSlug } from "@/lib/store-slug-check";

const NOT_FOUND_PATH = "/not/found";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const rule = findProtectedRoute(pathname);
  const authRoute = isAuthRoute(pathname);

  if (!rule && !authRoute) {
    if (!(await isMissingSlug(pathname))) return NextResponse.next();
    return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url), { status: 404 });
  }

  const data = await getSession(request);
  const user = data?.user && !data.user.isBanned ? data.user : null;

  if (authRoute) {
    if (!user) return NextResponse.next();
    const callback = request.nextUrl.searchParams.get("callbackUrl");
    const target = isSafeRedirect(callback) ? callback : homeFor(user.role);
    return NextResponse.redirect(new URL(target, request.url));
  }

  if (!user) {
    const loginUrl = new URL(loginPathFor(pathname), request.url);
    loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (rule?.roles && (!user.role || !rule.roles.includes(user.role))) {
    return NextResponse.redirect(new URL(homeFor(user.role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*", "/login", "/signup", "/product/:slug", "/category/:slug", "/brand/:slug", "/((?!_next|api)[^/.]+)", "/((?!robots|sitemap)[^/]+\\.(?:php|html|txt|xml|aspx?))"],
};
