"use client"

import { useEffect, useState } from "react"

/* ─── Notification type → icon + colors ────────────────────────── */
const TYPE_META = {
  announcement: {
    bg: "#EFF6FF",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    accent: "#3B82F6",
  },
  menu: {
    bg: "#ECFDF5",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/><line x1="7" y1="2" x2="7" y2="11"/>
        <path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
      </svg>
    ),
    accent: "#10B981",
  },
  alert: {
    bg: "#FFF4E5",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
      </svg>
    ),
    accent: "#F59E0B",
  },
  general: {
    bg: "#F5F3FF",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12a10 10 0 01-10 10A10 10 0 012 12a10 10 0 0110-10 10 10 0 0110 10z"/>
        <path d="M12 8h.01M12 12v4"/>
      </svg>
    ),
    accent: "#8B5CF6",
  },
}

/* Guess type from title/message keywords */
function inferType(n) {
  const text = `${n.title} ${n.message}`.toLowerCase()
  if (text.includes("menu") || text.includes("meal") || text.includes("food") || text.includes("lunch") || text.includes("dinner") || text.includes("breakfast")) return "menu"
  if (text.includes("alert") || text.includes("urgent") || text.includes("warning") || text.includes("closed")) return "alert"
  if (text.includes("announce") || text.includes("notice") || text.includes("update")) return "announcement"
  return "general"
}

/* Format relative timestamp */
function formatDate(dateStr) {
  const date = new Date(dateStr)
  const now   = new Date()
  const diffMs = now - date
  const diffMin = Math.floor(diffMs / 60000)
  const diffH   = Math.floor(diffMin / 60)
  const diffD   = Math.floor(diffH / 24)

  if (diffMin < 1)  return "just now"
  if (diffMin < 60) return `${diffMin}m ago`
  if (diffH   < 24) return `${diffH}h ago`
  if (diffD   < 7)  return `${diffD}d ago`
  return date.toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })
}

/* ─── Page ──────────────────────────────────────────────────────── */
export default function StudentNotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [loading,       setLoading]       = useState(true)
  // Track which IDs have been read (client-side only)
  const [readIds, setReadIds] = useState(new Set())

  const fetchNotifications = () =>
    fetch("/api/notifications")
      .then(r => r.json())
      .then(data => {
        setNotifications(data.notifications || [])
        setLoading(false)
      })

  useEffect(() => {
    fetchNotifications()
    const interval = setInterval(fetchNotifications, 30000)
    return () => clearInterval(interval)
  }, [])

  const markRead = (id) =>
    setReadIds(prev => new Set([...prev, id]))

  /* ── Loading skeletons ── */
  if (loading) {
    return (
      <>
        <style>{`
          @keyframes shimmer {
            0%   { background-position: -600px 0; }
            100% { background-position:  600px 0; }
          }
          .shimmer-bar {
            border-radius: 8px;
            background: linear-gradient(90deg,#f0f0f0 25%,#e4e4e4 50%,#f0f0f0 75%);
            background-size: 1200px 100%;
            animation: shimmer 1.5s infinite linear;
          }
        `}</style>
        <div style={{ maxWidth:520, margin:"0 auto" }}>
          <div className="shimmer-bar" style={{ width:160, height:22, marginBottom:10 }} />
          <div className="shimmer-bar" style={{ width:110, height:13, marginBottom:28 }} />
          {[1,2,3,4].map(i => (
            <div key={i} style={{
              background:"#fff", borderRadius:16, padding:"14px 16px 14px 0",
              marginBottom:10, display:"flex", overflow:"hidden",
              boxShadow:"0 2px 12px rgba(0,0,0,0.055)", border:"1px solid #F3F4F6",
            }}>
              <div style={{ width:3, background:"#E5E7EB", alignSelf:"stretch", marginRight:14, borderRadius:"0 3px 3px 0" }} />
              <div style={{ flex:1, display:"flex", flexDirection:"column", gap:8 }}>
                <div style={{ display:"flex", justifyContent:"space-between" }}>
                  <div className="shimmer-bar" style={{ width:"45%", height:13 }} />
                  <div className="shimmer-bar" style={{ width:"18%", height:11 }} />
                </div>
                <div className="shimmer-bar" style={{ width:"90%", height:12 }} />
                <div className="shimmer-bar" style={{ width:"70%", height:12 }} />
              </div>
            </div>
          ))}
        </div>
      </>
    )
  }

  const unreadCount = notifications.filter(n => !readIds.has(n._id)).length

  return (
    <>
      <style>{`
        .notif-card {
          transition: box-shadow 0.2s ease, transform 0.2s ease, background 0.3s ease;
          cursor: pointer;
        }
        .notif-card:hover {
          box-shadow: 0 6px 24px rgba(0,0,0,0.10) !important;
          transform: translateY(-1px);
        }
        @keyframes dot-glow {
          0%,100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.6); }
          50%      { box-shadow: 0 0 0 4px rgba(16,185,129,0); }
        }
        .unread-dot { animation: dot-glow 2s ease-in-out infinite; }
      `}</style>

      <div style={{ maxWidth:520, margin:"0 auto" }}>

        {/* ── Page header ── */}
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:24 }}>
          <div>
            <h1 style={{ fontSize:24, fontWeight:800, color:"#111827", margin:0 }}>
              Notifications
            </h1>
            <p style={{ fontSize:13, color:"#9ca3af", marginTop:4, fontWeight:500 }}>
              Announcements from warden
            </p>
          </div>

          {/* Unread badge */}
          {unreadCount > 0 && (
            <div style={{
              marginTop:4,
              background:"linear-gradient(135deg,#10B981,#059669)",
              color:"#fff", fontSize:11, fontWeight:800,
              padding:"3px 10px", borderRadius:999,
              boxShadow:"0 2px 8px rgba(16,185,129,0.4)",
            }}>
              {unreadCount} new
            </div>
          )}
        </div>

        {/* ── Empty state ── */}
        {notifications.length === 0 ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center",
            justifyContent:"center", paddingTop:56, paddingBottom:56, gap:14 }}>
            <div style={{
              width:90, height:90, borderRadius:"50%",
              background:"#fff",
              display:"flex", alignItems:"center", justifyContent:"center",
              boxShadow:"0 8px 32px rgba(0,0,0,0.07)",
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
                stroke="#D1D5DB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 01-3.46 0"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            </div>
            <p style={{ fontWeight:700, color:"#374151", fontSize:16, margin:0 }}>
              No announcements yet
            </p>
            <p style={{ fontSize:13, color:"#9ca3af", fontWeight:500, textAlign:"center",
              maxWidth:220, margin:0, lineHeight:1.6 }}>
              The warden hasn't posted anything yet. Check back later.
            </p>
          </div>

        ) : (
          /* ── Notification feed ── */
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {notifications.map((n) => {
              const isRead = readIds.has(n._id)
              const type   = inferType(n)
              const meta   = TYPE_META[type] ?? TYPE_META.general

              return (
                <div
                  key={n._id}
                  className="notif-card"
                  onClick={() => markRead(n._id)}
                  style={{
                    background: isRead ? "#fff" : "#FAFFFE",
                    border: "1px solid #F3F4F6",
                    borderRadius: 16,
                    padding: "14px 16px 14px 0",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.055)",
                    display: "flex",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  {/* ── Left accent bar ── */}
                  <div style={{
                    width: 3, flexShrink: 0,
                    background: isRead ? "#E5E7EB" : meta.accent,
                    borderRadius: "0 3px 3px 0",
                    marginRight: 14,
                    alignSelf: "stretch",
                    transition: "background 0.3s ease",
                  }} />

                  {/* ── Card body ── */}
                  <div style={{ flex:1, minWidth:0 }}>

                    {/* Top row: icon + title + timestamp */}
                    <div style={{
                      display:"flex", alignItems:"flex-start",
                      justifyContent:"space-between", gap:10, marginBottom:6,
                    }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        {/* Type icon badge */}
                        <div style={{
                          width:30, height:30, borderRadius:"50%",
                          background: meta.bg,
                          display:"flex", alignItems:"center", justifyContent:"center",
                          flexShrink:0,
                        }}>
                          {meta.icon}
                        </div>

                        {/* Title */}
                        <p style={{
                          fontWeight:800, color:"#111827", fontSize:14,
                          margin:0, lineHeight:1.3,
                        }}>
                          {n.title}
                        </p>
                      </div>

                      {/* Timestamp — top right */}
                      <span style={{
                        fontSize:11, color:"#D1D5DB", fontWeight:600,
                        whiteSpace:"nowrap", flexShrink:0, marginTop:1,
                      }}>
                        {formatDate(n.createdAt)}
                      </span>
                    </div>

                    {/* Message body */}
                    <p style={{
                      fontSize:13, color:"#6B7280", fontWeight:500,
                      margin:0, lineHeight:1.65,
                      paddingLeft:38,  /* indent under icon */
                    }}>
                      {n.message}
                    </p>

                    {/* Sender label */}
                    {n.sender && (
                      <p style={{
                        fontSize:11, color:"#9ca3af", fontWeight:700,
                        marginTop:6, paddingLeft:38,
                        letterSpacing:"0.04em",
                      }}>
                        — {n.sender}
                      </p>
                    )}
                  </div>

                  {/* ── Unread dot — top-left of card ── */}
                  {!isRead && (
                    <div className="unread-dot" style={{
                      position:"absolute", top:13, right:14,
                      width:8, height:8, borderRadius:"50%",
                      background:"#10B981",
                    }} />
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}