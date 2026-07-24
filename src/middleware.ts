import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth/session";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("futurepath_session")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    await verifyToken(token);

    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: [
    "/student/:path*",
    "/mentor/:path*",
    "/admin/:path*",
  ],
};