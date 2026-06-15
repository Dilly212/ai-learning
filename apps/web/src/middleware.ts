import { NextRequest, NextResponse } from "next/server";

const USER_COOKIE = "learn-uid";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  if (!request.cookies.get(USER_COOKIE)) {
    response.cookies.set(USER_COOKIE, crypto.randomUUID(), {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: true,
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
