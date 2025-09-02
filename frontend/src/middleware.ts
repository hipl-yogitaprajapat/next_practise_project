// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";
// import { jwtDecode } from "jwt-decode";

// interface DecodedToken {
//   exp: number;
//   role: string;
//   [key: string]: any;
// }

// const PUBLIC_AUTH_ROUTES = ["/login", "/register"];

// // Role-based route access
// const ROLE_BASED_ROUTES: Record<string, string[]> = {
//   client: ["/client"],
//   developer: ["/developer"],
//   designer: ["/designer"],
//   tester: ["/tester"],
//   admin: ["/admin", "/dashboard"],
// };

// export function middleware(req: NextRequest) {
//   const token = req.cookies.get("token")?.value;
//   const { pathname } = req.nextUrl;

//   // Public routes (login/register) - no token required
//   if (!token && PUBLIC_AUTH_ROUTES.includes(pathname)) {
//     return NextResponse.next();
//   }

//   // If no token and trying to access protected route → redirect to login
//   if (!token) {
//     return NextResponse.redirect(new URL("/login", req.url));
//   }

//   try {
//     const decoded = jwtDecode<DecodedToken>(token);
//     const currentTime = Math.floor(Date.now() / 1000);

//     // Token expired
//     if (decoded.exp < currentTime) {
//       return NextResponse.redirect(new URL("/login", req.url));
//     }

//     const userRole = decoded.role;
//     const allowedRoutes = ROLE_BASED_ROUTES[userRole] || [];

//     // If trying to access a route not allowed for their role
//     if (!allowedRoutes.some((route) => pathname.startsWith(route))) {
//       return NextResponse.redirect(new URL(`/${userRole}`, req.url));
//     }

//   } catch (error) {
//     console.error("Invalid JWT:", error);
//     return NextResponse.redirect(new URL("/login", req.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//  matcher: ['/((?!_next|api|.*\\..*).*)'],
// };


// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtDecode } from "jwt-decode";
import { getToken } from "next-auth/jwt";

interface DecodedToken {
  exp: number;
  role: string;
  [key: string]: any;
}

const PUBLIC_AUTH_ROUTES = ["/login", "/register"];

const ROLE_BASED_ROUTES: Record<string, string[]> = {
  client: ["/client"],
  developer: ["/developer"],
  designer: ["/designer"],
  tester: ["/tester"],
  admin: ["/dashboard"],
};

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1. Try to get your custom JWT (email/password)
  const customToken = req.cookies.get("token")?.value;

  // 2. Try to get NextAuth session token
  const nextAuthToken = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // If neither customToken nor nextAuthToken, allow only public routes
  if (!customToken && !nextAuthToken) {
    if (PUBLIC_AUTH_ROUTES.includes(pathname)) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/login", req.url));
  }

  let userRole: string | null = null;

  try {
    if (customToken) {
      // Handle your JWT case
      const decoded = jwtDecode<DecodedToken>(customToken);
      const currentTime = Math.floor(Date.now() / 1000);

      if (decoded.exp < currentTime) {
        return NextResponse.redirect(new URL("/login", req.url));
      }
      userRole = decoded.role;
    } else if (nextAuthToken) {
      // Handle NextAuth case
      // By default, Google/GitHub give no role — you must add role in `callbacks.jwt`
      userRole = (nextAuthToken as any).role || "developer"; // fallback role
    }
  } catch (err) {
    console.error("Token decode error:", err);
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Role-based routing
  if (userRole) {
    const allowedRoutes = ROLE_BASED_ROUTES[userRole] || [];
    if (!allowedRoutes.some((route) => pathname.startsWith(route))) {
      return NextResponse.redirect(new URL(`/${userRole}`, req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
