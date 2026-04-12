import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export default async function Home() {
  const session = await getServerSession(authOptions)

  // If logged in, redirect based on role
  if (session) {
    if (session.user.role === "student") redirect("/student/dashboard")
    if (session.user.role === "warden") redirect("/warden/dashboard")
    if (session.user.role === "mess_incharge") redirect("/mess-incharge/dashboard")
  }

  // If not logged in, go to login
  redirect("/HomePage")
}