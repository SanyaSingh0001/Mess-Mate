"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import toast from "react-hot-toast"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please fill all fields")
      return
    }

    setLoading(true)

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false   // we manually redirect based on role
    })

    if (result?.error) {
      toast.error("Invalid email or password")
      setLoading(false)
      return
    }

    // Fetch session to get role
    const res = await fetch("/api/auth/session")
    const session = await res.json()

    if (session?.user?.role === "student")
      router.push("/student/dashboard")
    else if (session?.user?.role === "warden")
      router.push("/warden/dashboard")
    else if (session?.user?.role === "mess_incharge")
      router.push("/mess-incharge/dashboard")

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50
                    to-amber-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🍱</div>
          <h1 className="text-3xl font-bold text-gray-800">MessMate</h1>
          <p className="text-gray-500 mt-1">Smart Mess Management</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border-2 border-gray-200 p-3 rounded-xl
                         outline-none focus:border-orange-400 transition-colors"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border-2 border-gray-200 p-3 rounded-xl
                         outline-none focus:border-orange-400 transition-colors"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600
                       text-white font-semibold p-3 rounded-xl
                       transition-colors disabled:opacity-50 mt-2"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>

        <p className="text-center text-gray-500 mt-6 text-sm">
          New here?{" "}
          <Link href="/signup"
            className="text-orange-500 font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  )
}