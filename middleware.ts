import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;

    // Auth pages that logged-in users shouldn't access
    const authPages = ["/login", "/register", "/forgot-password"];

    // If user is logged in and trying to access auth pages, redirect to dashboard
    if (token && authPages.includes(pathname)) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        const authPages = ["/login", "/register", "/forgot-password"];

        // Always allow access to auth pages (middleware function will handle redirects)
        if (authPages.includes(pathname)) {
          return true;
        }

        // Allow access to home page
        if (pathname === "/") {
          return true;
        }

        // For all other pages, require authentication
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    // Match all routes except API auth routes and static assets
    "/((?!api/auth|_next/static|_next/image|favicon.ico|login-illustration.png).*)",
  ],
};
