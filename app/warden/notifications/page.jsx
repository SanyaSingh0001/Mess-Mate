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
      {/* Same banner as issues/menu/dashboard */}
      <div className="relative overflow-hidden bg-emerald-900 rounded-[2.5rem] p-8 text-white mb-8 shadow-2xl shadow-emerald-200">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/30 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-300">Warden Portal</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Notifications</h1>
          <p className="text-emerald-200/80 text-sm mt-1 font-semibold">Send announcements to all students</p>
        </div>
      </div>

      <div className="bg-white border-2 border-emerald-50 rounded-2xl p-5 mb-6
                      hover:border-emerald-200 transition-all duration-200">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-xl bg-violet-500 flex items-center justify-center text-white text-sm">📢</div>
          <p className="font-black text-gray-800">New Announcement</p>
        </div>

        <input
          placeholder="Title e.g. Menu Change Tomorrow"
          className="w-full border-2 border-emerald-100 rounded-xl p-3 mb-3
                     outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200
                     text-sm text-black bg-emerald-50 focus:bg-white transition-all"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your message here..."
          className="w-full border-2 border-emerald-100 rounded-xl p-3 h-24 resize-none
                     outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200
                     text-sm text-black bg-emerald-50 focus:bg-white transition-all"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={handleSend}
          disabled={loading}
          className="w-full bg-emerald-900 text-white p-3.5 rounded-xl font-black mt-3
                     hover:bg-emerald-800 active:scale-[0.98] transition-all duration-200
                     disabled:opacity-50 shadow-md shadow-emerald-900/30"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Sending...
            </span>
          ) : "Send to All Students 🔔"}
        </button>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-[11px] font-black text-emerald-900 uppercase tracking-[0.3em]">Sent Notifications</h2>
        <div className="h-px flex-1 bg-emerald-200/60 rounded-full" />
        <span className="text-[11px] font-black text-emerald-900 uppercase tracking-[0.2em]">{notifications.length} sent</span>
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-3xl mb-2">🔕</p>
          <p className="text-black">No notifications sent yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n._id}
              className="bg-white border-2 border-emerald-50 rounded-2xl p-4
                         hover:border-emerald-200 hover:shadow-md transition-all duration-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-black">{n.title}</p>
                  <p className="text-sm text-black mt-1">{n.message}</p>
                  <p className="text-xs text-black mt-2">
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