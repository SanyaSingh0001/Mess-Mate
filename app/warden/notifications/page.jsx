"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"

export default function WardenNotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [title, setTitle] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const fetchNotifications = async () => {
    const res = await fetch("/api/notifications")
    const data = await res.json()
    setNotifications(data.notifications || [])
  }

  useEffect(() => { fetchNotifications() }, [])

  const handleSend = async () => {
    if (!title.trim() || !message.trim()) {
      toast.error("Please fill title and message")
      return
    }

    setLoading(true)

    const res = await fetch("/api/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, message })
    })

    if (res.ok) {
      toast.success("Notification sent!")
      setTitle("")
      setMessage("")
      fetchNotifications()
    } else {
      toast.error("Failed to send")
    }

    setLoading(false)
  }

  const handleDelete = async (id) => {
    const res = await fetch("/api/notifications", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    })

    if (res.ok) {
      toast.success("Deleted!")
      fetchNotifications()
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        Notifications
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        Send announcements to all students
      </p>

      {/* Send notification form */}
      <div className="bg-white border-2 border-gray-100
                      rounded-2xl p-5 mb-6">
        <p className="font-semibold text-gray-700 mb-4">
          New Announcement
        </p>

        <input
          placeholder="Title eg. Menu Change Tomorrow"
          className="w-full border-2 border-gray-200 rounded-xl p-3
                     outline-none focus:border-blue-400 mb-3 text-sm"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your message here..."
          className="w-full border-2 border-gray-200 rounded-xl p-3
                     outline-none focus:border-blue-400 h-24 text-sm"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={handleSend}
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-xl
                     font-medium mt-3 hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send to All Students 🔔"}
        </button>
      </div>

      {/* Sent notifications list */}
      <h2 className="font-semibold text-gray-700 mb-3">
        Sent Notifications
      </h2>

      {notifications.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          <p className="text-3xl mb-2">🔕</p>
          <p>No notifications sent yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n._id}
              className="bg-white border-2 border-gray-100
                         rounded-2xl p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{n.title}</p>
                  <p className="text-sm text-gray-600 mt-1">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    By {n.createdBy} • {new Date(n.createdAt)
                      .toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                      })}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(n._id)}
                  className="text-red-400 hover:text-red-600
                             text-xl ml-3 mt-1"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}