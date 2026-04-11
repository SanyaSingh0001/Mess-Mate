import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function WardenDashboard() {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== "warden") {
    redirect("/login")
  }

  const cards = [
    {
      href: "/warden/issues",
      icon: "⚠️",
      title: "Student Issues",
      desc: "View and update complaint status",
      bg: "bg-red-50",
      border: "border-red-200"
    },
    {
      href: "/warden/menu",
      icon: "📅",
      title: "Manage Menu",
      desc: "Add or delete weekly menu items",
      bg: "bg-green-50",
      border: "border-green-200"
    },
    {
      href: "/warden/notifications",
      icon: "🔔",
      title: "Notifications",
      desc: "Send announcements to students",
      bg: "bg-blue-50",
      border: "border-blue-200"
    },
    // ✅ Health Analyzer card added
    {
      href: "/health-analyzer",
      icon: "🥗",
      title: "Health Analyzer",
      desc: "Get AI-powered nutrition plan based on mess meals",
      bg: "bg-teal-50",
      border: "border-teal-200"
    },
  ]

  return (
    <div>
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600
                      rounded-2xl p-6 text-white mb-6">
        <p className="text-blue-100 text-sm">Welcome back,</p>
        <h1 className="text-2xl font-bold mt-0.5">
          {session.user.name} 👋
        </h1>
        <p className="text-blue-100 text-sm mt-1">Warden Dashboard</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className={`${card.bg} ${card.border} border-2 p-5
                        rounded-2xl flex items-center gap-4
                        hover:opacity-90 transition-opacity`}
          >
            <span className="text-4xl">{card.icon}</span>
            <div>
              <p className="font-semibold text-gray-800">{card.title}</p>
              <p className="text-sm text-gray-500">{card.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}