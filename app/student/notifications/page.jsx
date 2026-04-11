"use client"

import { useEffect, useState } from "react"

export default function StudentNotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/notifications")
      .then(res => res.json())
      .then(data => {
        setNotifications(data.notifications || [])
        setLoading(false)
      })

    // Poll every 30 seconds for new notifications
    const interval = setInterval(() => {
      fetch("/api/notifications")
        .then(res => res.json())
        .then(data => setNotifications(data.notifications || []))
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        Notifications
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        Announcements from warden
      </p>

      {notifications.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🔕</p>
          <p>No announcements yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n._id}
              className="bg-white border-2 border-blue-100
                         rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <span>🔔</span>
                <p className="font-semibold text-gray-800">{n.title}</p>
              </div>
              <p className="text-sm text-gray-600">{n.message}</p>
              <p className="text-xs text-gray-400 mt-2">
                {new Date(n.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                })}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}