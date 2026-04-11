"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import toast from "react-hot-toast"

export default function SignupPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    roomNumber: ""
  })

  const handleSignup = async () => {
    if (!formData.name || !formData.email || !formData.password) {
      toast.error("Please fill all fields")
      return
    }
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters")
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      })
      const data = await res.json()
      if (res.ok) {
        toast.success("Account created! Please login.")
        router.push("/login")
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error("Something went wrong")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white font-sans selection:bg-emerald-100 overflow-hidden">
      
      {/* --- Visual Branding Side (Matching Login Theme) --- */}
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
            Start your journey to <br />
            <span className="text-emerald-600">better dining.</span>
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-white/50 transition-colors cursor-default">
              <div className="bg-white p-3 rounded-2xl shadow-sm text-xl">✨</div>
              <div>
                <p className="font-bold text-gray-900">Personalized Profiles</p>
                <p className="text-sm text-gray-500">Tailor your experience based on your specific hostel role.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-white/50 transition-colors cursor-default">
              <div className="bg-white p-3 rounded-2xl shadow-sm text-xl">🤝</div>
              <div>
                <p className="font-bold text-gray-900">Seamless Collaboration</p>
                <p className="text-sm text-gray-500">Connect with wardens and mess staff in one unified platform.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="z-10 text-[10px] font-bold text-emerald-700/50 uppercase tracking-[0.3em]">
          Join the community • 2026 Hackathon
        </div>
      </div>

      {/* --- Signup Form Side --- */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-24 bg-white z-20 overflow-y-auto">
        <div className="w-full max-w-md animate-in fade-in zoom-in duration-500 py-10">
          
          <div className="mb-10">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-3">Create account</h1>
            <p className="text-gray-400 font-medium">Join MessMate and elevate your mess life.</p>
          </div>

          <div className="space-y-5">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-emerald-800/40 uppercase tracking-[0.2em] block ml-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Najuk Singh"
                className="w-full bg-gray-50 border-2 border-gray-50 p-4 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50 transition-all text-gray-800 font-medium"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            {/* University Email */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-emerald-800/40 uppercase tracking-[0.2em] block ml-1">
                University Email
              </label>
              <input
                type="email"
                placeholder="name@university.edu"
                className="w-full bg-gray-50 border-2 border-gray-50 p-4 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50 transition-all text-gray-800 font-medium"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-emerald-800/40 uppercase tracking-[0.2em] block ml-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-gray-50 border-2 border-gray-50 p-4 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50 transition-all text-gray-800 font-medium"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            {/* Designation / Role */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-emerald-800/40 uppercase tracking-[0.2em] block ml-1">
                Designation
              </label>
              <select
                className="w-full bg-gray-50 border-2 border-gray-50 p-4 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50 transition-all text-gray-800 font-medium cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M5%207L10%2012L15%207%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E')] bg-[length:18px_18px] bg-[right_1.2rem_center] bg-no-repeat"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="student">Student Account</option>
                <option value="warden">Warden Access</option>
                <option value="mess_incharge">Mess Management</option>
              </select>
            </div>

            <div className="pt-4">
              <button
                onClick={handleSignup}
                disabled={loading}
                className="w-full bg-gray-900 hover:bg-emerald-600 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-emerald-100 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 group"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Create Account</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-400 font-medium">
              Already have an account?{" "}
              <Link href="/login" className="text-emerald-600 font-bold hover:underline underline-offset-4 decoration-2">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}