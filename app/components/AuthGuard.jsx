"use client"

import { useEffect, useState } from "react"
import { useSession, getSession } from "next-auth/react"
import { useRouter } from "next/navigation"

async function fetchSession() {
  const res = await fetch("/api/auth/session", { cache: "no-store" })
  if (!res.ok) return null
  return res.json()
}

export default function AuthGuard({ children, requiredRole }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    if (status === "loading") return

    let cancelled = false

    const verifyAuth = async () => {
      if (status === "authenticated" && session?.user?.role === requiredRole) {
        if (!cancelled) setAllowed(true)
        return
      }

      const freshSession = await getSession()
      if (freshSession?.user?.role === requiredRole) {
        if (!cancelled) setAllowed(true)
        return
      }

      if (!cancelled) router.replace("/login")
    }

    verifyAuth()
    return () => { cancelled = true }
  }, [status, session, requiredRole, router])

  useEffect(() => {
    const handlePageShow = async (event) => {
      if (!event.persisted) return

      const sessionData = await fetchSession()
      if (!sessionData?.user || sessionData.user.role !== requiredRole) {
        router.replace("/login")
      }
    }

    window.addEventListener("pageshow", handlePageShow)
    return () => window.removeEventListener("pageshow", handlePageShow)
  }, [requiredRole, router])

  if (status === "loading" || !allowed) return null

  return children
}

export async function logout(router) {
  const { signOut } = await import("next-auth/react")
  await signOut({ redirect: false })
  router.replace("/login")
}
