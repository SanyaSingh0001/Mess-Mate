import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const response = NextResponse.next()

    // These headers tell browser NEVER cache these pages
    // So back button can't show old logged-in page
    response.headers.set("Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    )
    response.headers.set("Pragma", "no-cache")
    response.headers.set("Expires", "0")

    return response
  },
  {
    pages: { signIn: "/login" }
  }
)

export const config = {
  matcher: [
    "/student/:path*",
    "/warden/:path*",
    "/mess-incharge/:path*",
    "/ngo/:path*"
  ]
}