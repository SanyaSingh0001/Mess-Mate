import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== "student") {
    redirect("/login")
  }

  const cards = [
    {
      href: "/student/issues",
      icon: "⚠️",
      title: "Report Issue",
      desc: "Raise a complaint about food or hygiene",
      bg: "bg-[#F2FBF7]",
      border: "border-emerald-100/50",
      iconBg: "bg-red-50",
      accent: "text-red-600"
    },
    {
      href: "/student/skip-meal",
      icon: "🍱",
      title: "Skip Meal",
      desc: "Inform mess if you won't be eating",
      bg: "bg-[#F2FBF7]",
      border: "border-emerald-100/50",
      iconBg: "bg-orange-50",
      accent: "text-orange-600"
    },
    {
      href: "/student/menu",
      icon: "📅",
      title: "Weekly Menu",
      desc: "Check what's being served today",
      bg: "bg-[#F2FBF7]",
      border: "border-emerald-100/50",
      iconBg: "bg-emerald-50",
      accent: "text-emerald-600"
    },
    {
      href: "/student/my-issues",
      icon: "📝",
      title: "My Issues",
      desc: "Track your existing complaints",
      bg: "bg-[#F2FBF7]",
      border: "border-emerald-100/50",
      iconBg: "bg-blue-50",
      accent: "text-blue-600"
    },
    {
      href: "/health-analyzer",
      icon: "🥗",
      title: "Health AI",
      desc: "AI-powered nutrition and meal plans",
      bg: "bg-emerald-600",
      border: "border-emerald-600",
      iconBg: "bg-white/20",
      accent: "text-white",
      isPremium: true
    },
    {
      href: "/student/guidelines",
      icon: "📖",
      title: "Guidelines",
      desc: "Mess rules and community etiquettes",
      bg: "bg-[#F2FBF7]",
      border: "border-emerald-100/50",
      iconBg: "bg-purple-50",
      accent: "text-purple-600"
    },
  ]

  return (
    <div className="min-h-screen bg-white pb-10">
      {/* --- PREMIUM WELCOME HEADER --- */}
      <div className="relative overflow-hidden bg-gray-900 rounded-[2.5rem] p-8 text-white mb-8 shadow-2xl shadow-emerald-100">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 opacity-80">Student Portal</span>
          <h1 className="text-3xl font-black mt-2 tracking-tight">
            Hello, {session.user.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-400 text-sm mt-1 font-medium">
            Ready for a healthy meal today?
          </p>
        </div>
      </div>

      {/* --- DASHBOARD GRID --- */}
      <div className="px-1">
        <div className="flex items-center justify-between mb-5">
            <h2 className="text-[11px] font-black text-emerald-800/40 uppercase tracking-[0.3em]">Quick Actions</h2>
            <div className="h-px flex-1 bg-emerald-50 ml-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className={`${card.bg} ${card.border} border-2 p-5 rounded-[2rem] 
                          transition-all hover:shadow-xl hover:shadow-emerald-50 group active:scale-[0.98]
                          flex flex-col justify-between min-h-[160px] relative overflow-hidden`}
            >
              {/* Card Header: Icon + Arrow */}
              <div className="flex justify-between items-start">
                <div className={`${card.iconBg} w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm transition-transform group-hover:scale-110`}>
                  {card.icon}
                </div>
                <span className={`${card.isPremium ? 'text-white/50' : 'text-emerald-200'} text-xs font-black group-hover:translate-x-1 transition-transform`}>
                  NEXT →
                </span>
              </div>

              {/* Card Body: Title + Desc */}
              <div className="mt-4">
                <p className={`font-black tracking-tight text-lg ${card.isPremium ? 'text-white' : 'text-gray-900'}`}>
                    {card.title}
                </p>
                <p className={`text-xs font-medium mt-1 leading-relaxed ${card.isPremium ? 'text-emerald-100/70' : 'text-gray-400'}`}>
                    {card.desc}
                </p>
              </div>

              {/* Decorative accent for the premium card */}
              {card.isPremium && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 blur-2xl"></div>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* --- FOOTER STATUS --- */}
      <div className="mt-10 p-5 bg-[#F2FBF7] rounded-3xl border border-emerald-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <p className="text-[10px] font-black text-emerald-800/50 uppercase tracking-widest">Mess Status: Open</p>
        </div>
        <p className="text-[10px] font-black text-emerald-800/30 uppercase tracking-widest">v2.0.26</p>
      </div>
    </div>
  )
}