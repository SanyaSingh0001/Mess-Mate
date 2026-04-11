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
      desc: "Raise a complaint about food, hygiene or staff",
      bg: "bg-red-50",
      border: "border-red-200",
      hover: "hover:bg-red-100"
    },
    {
      href: "/student/skip-meal",
      icon: "🍱",
      title: "Skip Meal",
      desc: "Inform mess if you won't be eating",
      bg: "bg-orange-50",
      border: "border-orange-200",
      hover: "hover:bg-orange-100"
    },
    {
      href: "/student/menu",
      icon: "📅",
      title: "Weekly Menu",
      desc: "See what's being served this week",
      bg: "bg-green-50",
      border: "border-green-200",
      hover: "hover:bg-green-100"
    },
    {
      href: "/student/my-issues",
      icon: "📝",
      title: "My Issues",
      desc: "Track status of your complaints",
      bg: "bg-blue-50",
      border: "border-blue-200",
      hover: "hover:bg-blue-100"
    },
    // ✅ Health Analyzer card added
    {
      href: "/health-analyzer",
      icon: "🥗",
      title: "Health Analyzer",
      desc: "Get AI-powered nutrition plan based on your mess meals",
      bg: "bg-teal-50",
      border: "border-teal-200",
      hover: "hover:bg-teal-100"
    },
    {
      href: "/student/guidelines",
      icon: "📖",
      title: "Guidelines",
      desc: "Mess rules and community etiquettes",
      bg: "bg-purple-50",
      border: "border-purple-200",
      hover: "hover:bg-purple-100"
    },
  ]

  return (
    <div>
      {/* Welcome header */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500
                      rounded-2xl p-6 text-white mb-6">
        <p className="text-orange-100 text-sm">Welcome back,</p>
        <h1 className="text-2xl font-bold mt-0.5">
          {session.user.name} 👋
        </h1>
        {/*<p className="text-orange-100 text-sm mt-1">
          Room: {session.user.roomNumber || "N/A"}
        </p>*/}
      </div>

      {/* Quick action cards */}
      <h2 className="font-semibold text-gray-700 mb-3">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className={`${card.bg} ${card.border} ${card.hover}
                        border-2 p-4 rounded-2xl transition-colors
                        ${card.title === "Guidelines" ? "col-span-2" : ""}`}
          >
            <span className="text-3xl">{card.icon}</span>
            <p className="font-semibold text-gray-800 mt-2">{card.title}</p>
            <p className="text-xs text-gray-500 mt-0.5">{card.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}