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
    /* Background: Subtle gradient with a slight tint to separate from white card */
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-gradient-to-tr from-slate-100 via-orange-50 to-slate-200">
      
      {/* The "Pop-out" Card: Glassmorphism effect so it doesn't mix with background */}
      <div className="relative w-full max-w-md bg-white/90 backdrop-blur-md rounded-[40px] shadow-[0_40px_100px_-15px_rgba(0,0,0,0.1)] border border-white p-10 md:p-12 transition-all duration-700">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-block p-4 bg-orange-500 rounded-3xl shadow-xl shadow-orange-200 mb-5">
            <span className="text-4xl leading-none">🍱</span>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight leading-none">
            Mess<span className="text-orange-500">Mate</span>
          </h1>
          <p className="text-gray-600 mt-3 font-medium text-sm">Elevate your campus dining experience</p>
        </div>

        <div className="space-y-6">
          {/* Inputs: Normal font-weight for values, Bold only for labels */}
          <div>
            <label className="text-sm font-bold text-gray-800 ml-1 mb-2 block">Full Name</label>
            <input
              className="w-full bg-white/50 border border-gray-200 p-4 rounded-2xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all text-gray-800 font-normal placeholder:text-gray-400"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-800 ml-1 mb-2 block">Email Address</label>
            <input
              type="email"
              className="w-full bg-white/50 border border-gray-200 p-4 rounded-2xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all text-gray-800 font-normal placeholder:text-gray-400"
              placeholder="name@university.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-800 ml-1 mb-2 block">Password</label>
            <input
              type="password"
              className="w-full bg-white/50 border border-gray-200 p-4 rounded-2xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all text-gray-800 font-normal placeholder:text-gray-400"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-800 ml-1 mb-2 block">Your Designation</label>
            <select
              className="w-full bg-white/50 border border-gray-200 p-4 rounded-2xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all text-gray-800 font-medium cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M5%207L10%2012L15%207%22%20stroke%3D%22%231F2937%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E')] bg-[length:18px_18px] bg-[right_1.2rem_center] bg-no-repeat"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="student">Student Account</option>
              <option value="warden">Warden Access</option>
              <option value="mess_incharge">Mess Management</option>
            </select>
          </div>

          {/* Premium Matte Button */}
          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full bg-gray-900 hover:bg-orange-600 text-white font-bold py-5 rounded-2xl shadow-xl shadow-gray-200 transition-all active:scale-[0.98] disabled:opacity-50 mt-4 tracking-wide"
          >
            {loading ? "Verifying..." : "Create Account"}
          </button>
        </div>

        {/* Improved Footer contrast */}
        <div className="mt-10 text-center">
          <p className="text-gray-600 font-medium">
            Already have an account?{" "}
            <Link href="/login" className="text-orange-600 font-bold hover:underline underline-offset-4">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}