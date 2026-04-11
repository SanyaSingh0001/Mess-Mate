import { withAuth } from "next-auth/middleware"

export default withAuth({
  pages: {
    signIn: "/login",
  },
})

export const config = {
  matcher: [
    "/student/:path*",
    "/warden/:path*"
   // "/mess-incharge/:path*"
  ]
}
