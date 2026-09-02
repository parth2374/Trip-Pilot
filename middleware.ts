import { clerkMiddleware } from "@clerk/nextjs/server";
import type { NextRequest } from "next/server";

const publicRoutes = ["/sign-in", "/sign-up", "/"];

export default clerkMiddleware(async (auth, req: NextRequest) => {
  const pathname = req.nextUrl.pathname;
  
  console.log("🔍 Middleware running on:", pathname); // Debug log

  const isPublic = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );

  console.log("📌 Is public route?:", isPublic); // Debug log

  if (!isPublic) {
    console.log("🔒 Protecting route:", pathname); // Debug log
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // This ensures middleware runs on ALL routes including "/"
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};