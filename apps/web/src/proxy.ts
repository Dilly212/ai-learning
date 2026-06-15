import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

const USER_COOKIE = "learn-uid";

// Routes that require any authenticated session
const AUTH_REQUIRED = ["/profile"];

// Routes that require admin role
const ADMIN_ROUTES = ["/admin"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // Set anonymous learn-uid cookie for guests (fallback identity for progress)
  if (!request.cookies.get(USER_COOKIE)) {
    response.cookies.set(USER_COOKIE, crypto.randomUUID(), {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: true,
      sameSite: "lax",
    });
  }

  // Auth + RBAC checks — read session once, use for both checks
  const needsAuth  = AUTH_REQUIRED.some((p) => pathname.startsWith(p));
  const needsAdmin = ADMIN_ROUTES.some((p) => pathname.startsWith(p));

  if (needsAuth || needsAdmin) {
    const session = await auth();

    if (!session) {
      const signInUrl = new URL("/api/auth/signin", request.url);
      signInUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(signInUrl);
    }

    if (needsAdmin && session.user.role !== "admin") {
      return NextResponse.redirect(new URL("/403", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/auth).*)"],
};
