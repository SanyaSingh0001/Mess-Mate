"use client"

import { useState, useEffect } from "react"
import { signIn, useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import toast from "react-hot-toast"

export default function LoginPage() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  // If already logged in, redirect forward
  // This prevents back button from showing login page
  useEffect(() => {
    if (status === "authenticated" && session) {
      if (session.user.role === "student")
        router.replace("/student/dashboard")
      else if (session.user.role === "warden")
        router.replace("/warden/dashboard")
      else if (session.user.role === "mess_incharge")
        router.replace("/mess-incharge/dashboard")
      else if (session.user.role === "ngo")
        router.replace("/ngo/dashboard")
    }
  }, [status, session])

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please fill all fields")
      return
    }
    setLoading(true)

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false
    })

    if (result?.error) {
      toast.error("Invalid credentials")
      setLoading(false)
      return
    }

    const res = await fetch("/api/auth/session")
    const sessionData = await res.json()

    // Use replace instead of push
    // replace removes login from history
    // so back button skips it completely
    if (sessionData?.user?.role === "student")
      router.replace("/student/dashboard")
    else if (sessionData?.user?.role === "warden")
      router.replace("/warden/dashboard")
    else if (sessionData?.user?.role === "mess_incharge")
      router.replace("/mess-incharge/dashboard")
    else if (sessionData?.user?.role === "ngo")
      router.replace("/ngo/dashboard")

    setLoading(false)
  }

  // Show nothing while checking session
  if (status === "loading") return null

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white font-sans selection:bg-emerald-100 overflow-hidden">

      {/* --- Visual Branding Side (Mint/Greenish Theme) --- */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#F2FBF7] p-16 flex-col justify-between relative overflow-hidden">

        {/* Animated Background Blobs */}
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-teal-50/60 rounded-full blur-3xl animate-bounce" style={{ animationDuration: '8s' }}></div>

        <div className="z-10 animate-in fade-in slide-in-from-left duration-700">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-emerald-500 h-10 w-10 rounded-xl flex items-center justify-center text-white text-xl shadow-lg shadow-emerald-200 group-hover:rotate-12 transition-transform">🍱</div>
            <span className="text-2xl font-black text-gray-900 tracking-tight">MessMate</span>
          </Link>
        </div>

        <div className="z-10 max-w-md animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
          <h2 className="text-5xl font-extrabold text-gray-900 leading-[1.15] mb-8">
            The standard for <br />
            <span className="text-emerald-600">healthy campus</span> dining.
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-white/50 transition-colors cursor-default">
              <div className="bg-white p-3 rounded-2xl shadow-sm text-xl">📊</div>
              <div>
                <p className="font-bold text-gray-900">Eco-Analytics</p>
                <p className="text-sm text-gray-500">Track and reduce food waste with smart consumption insights.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-white/50 transition-colors cursor-default">
              <div className="bg-white p-3 rounded-2xl shadow-sm text-xl">🥗</div>
              <div>
                <p className="font-bold text-gray-900">Green Nutrition</p>
                <p className="text-sm text-gray-500">Curated meal plans designed for student wellness and vitality.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="z-10 text-[10px] font-bold text-emerald-700/50 uppercase tracking-[0.3em]">
          Empowering Sustainability • 2026 Hackathon
        </div>
      </div>

      {/* --- Login Form Side --- */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-24 bg-white z-20">
        <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">

          <div className="mb-12">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-3">Welcome back</h1>
            <p className="text-gray-400 font-medium">Sign in to manage your mess experience.</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-emerald-800/40 uppercase tracking-[0.2em] block ml-1">
                University Email
              </label>
              <input
                type="email"
                placeholder="you@university.edu"
                className="w-full bg-gray-50 border-2 border-gray-50 p-4 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50 transition-all text-gray-800 font-medium"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-black text-emerald-800/40 uppercase tracking-[0.2em]">
                  Password
                </label>
                <Link href="#" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
                  Forgot?
                </Link>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-gray-50 border-2 border-gray-50 p-4 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50 transition-all text-gray-800 font-medium"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="pt-2">
              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-gray-900 hover:bg-emerald-600 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-emerald-100 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 group"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Go to Dashboard</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 text-center">
            <p className="text-gray-400 font-medium">
              New to the campus?{" "}
              <Link href="/signup" className="text-emerald-600 font-bold hover:underline underline-offset-4 decoration-2">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}