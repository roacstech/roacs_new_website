import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host")?.toLowerCase() ?? "";
  const pathname = req.nextUrl.pathname;
  const isAdminHost = host.startsWith("admin.");
  const isLocal =
    host.startsWith("localhost") || host.startsWith("127.0.0.1");

  // Block /admin and /api/admin on public domains (only allow admin.roacs.com & localhost)
  if (
    !isAdminHost &&
    !isLocal &&
    (pathname.startsWith("/admin") || pathname.startsWith("/api/admin"))
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  // On admin.roacs.com/, redirect straight to /admin
  if (isAdminHost && pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/admin/:path*", "/api/admin/:path*"],
};
