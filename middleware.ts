import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const role = req.nextauth.token?.role;
    const path = req.nextUrl.pathname;

    // 1. İşçi siyahısını yalnız admin görə bilər
    if (path.startsWith("/dashboard/staff") && role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // 2. Mətbəx lenti (Kitchen) yalnız aşpaz üçün açıqdır
    if (path.startsWith("/dashboard/kitchen") && role !== "kitchen") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      // Əgər token yoxdursa (istifadəçi daxil olmayıbsa), avtomatik olaraq login-ə yönləndirir
      authorized: ({ token }) => !!token,
    },
  }
);

// Hansı route-ların qorunacağını seçirik
export const config = { 
  matcher: ["/dashboard/:path*"] 
};