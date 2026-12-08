import { NextResponse } from "next/server";

const privateRoutes = ["/create-event", "/manage-events", "/joined-events"];

export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const isPrivate = privateRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (!isPrivate) {
    return NextResponse.next();
  }

  const hasSession =
    request.cookies.has("better-auth.session_token") ||
    request.cookies.has("__Secure-better-auth.session_token");

  if (hasSession) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("redirect", `${pathname}${search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/create-event/:path*", "/manage-events/:path*", "/joined-events/:path*"],
};
