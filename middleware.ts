import { NextResponse, type NextRequest } from "next/server";

const customerRoutes = ["/dashboard/customer", "/booking"];
const adminRoutes = ["/dashboard/admin"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminLogin = pathname === "/dashboard/admin/login";
  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route)) && !isAdminLogin;
  const isCustomerRoute = customerRoutes.some((route) => pathname.startsWith(route));
  const hasSessionHint = request.cookies.get("ce-authenticated")?.value === "true";

  if (!hasSessionHint && isAdminRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard/admin/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (!hasSessionHint && isCustomerRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/booking"]
};
