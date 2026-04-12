"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function MessInchargeDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [skipData, setSkipData] = useState(null)
  const [issueCount, setIssueCount] = useState(0)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login")
      return
    }

    if (status === "authenticated") {
      if (session?.user?.role !== "mess_incharge") {
        router.replace("/login")
        return
      }
      // Fetch quick stats
      fetchStats()
    }
  }, [status, session])

  const fetchStats = async () => {
    try {
      const [skipRes, issueRes] = await Promise.all([
        fetch("/api/skip-meal"),
        fetch("/api/issues")
      ])
      const skipJson = await skipRes.json()
      const issueJson = await issueRes.json()

      setSkipData(skipJson)
      setIssueCount(issueJson.issues?.length || 0)
    } catch (err) {
      console.log("Stats fetch error:", err)
    }
  }

  // Loading state
  if (status === "loading") {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  if (!session) return null

  const cards = [
    {
      href: "/mess-incharge/skip-data",
      icon: "🍱",
      title: "Skip Meal Data",
      desc: "See how many students skipping today",
      bg: "bg-orange-50",
      border: "border-orange-200",
      stat: skipData?.currentMeal
        ? `${skipData.count} skipping ${skipData.currentMeal}`
        : "No active slot"
    },
    {
      href: "/mess-incharge/issues",
      icon: "⚠️",
      title: "Student Issues",
      desc: "View and update complaints",
      bg: "bg-red-50",
      border: "border-red-200",
      stat: `${issueCount} total issues`
    },
    {
      href: "/mess-incharge/menu",
      icon: "📅",
      title: "Weekly Menu",
      desc: "View and add menu items",
      bg: "bg-green-50",
      border: "border-green-200",
      stat: "Tap to manage"
    },
    {
      href: "/mess-incharge/ngo-connect",
      icon: "🤝",
      title: "NGO Connect",
      desc: "Find NGOs for surplus food",
      bg: "bg-blue-50",
      border: "border-blue-200",
      stat: "Find nearby NGOs"
    },
  ]

  return (
    <div>
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 text-white mb-6">
        <p className="text-green-100 text-sm">Welcome back,</p>
        <h1 className="text-2xl font-bold mt-1">
          {session.user.name}
        </h1>
        <p className="text-green-100 text-sm mt-1">Mess Incharge Panel</p>

        {/* Quick stat in banner */}
        {skipData?.currentMeal && (
          <div className="bg-white bg-opacity-20 rounded-xl p-3 mt-4">
            <p className="text-xs text-green-100">Active Meal Slot</p>
            <p className="font-bold text-lg">{skipData.currentMeal}</p>
            <p className="text-sm text-green-100">
              {skipData.count} students skipping •{" "}
              {(skipData.totalStudents || 0) - skipData.count} eating
            </p>
          </div>
        )}
      </div>

      {/* Quick Action Cards */}
      <h2 className="font-semibold text-gray-700 mb-3">Quick Actions</h2>
      <div className="grid grid-cols-1 gap-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className={`${card.bg} ${card.border} border-2 p-4 rounded-2xl flex items-center gap-4 hover:opacity-80 transition-opacity`}
          >
            <span className="text-4xl">{card.icon}</span>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">{card.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">{card.desc}</p>
              <p className="text-xs font-medium text-gray-600 mt-1">
                {card.stat}
              </p>
            </div>
            <span className="text-gray-300 text-xl">→</span>
          </Link>
        ))}
      </div>
    </div>
  )
}