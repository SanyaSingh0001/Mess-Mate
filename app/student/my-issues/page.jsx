"use client"

import { useEffect, useState } from "react"

/* ─── Status badge config ───────────────────────────────────────── */
const STATUS = {
  "Pending":     { bg: "#FFF4E5", text: "#B45309", dot: "#F59E0B" },
  "In Progress": { bg: "#EFF6FF", text: "#1D4ED8", dot: "#3B82F6" },
  "Resolved":    { bg: "#ECFDF5", text: "#065F46", dot: "#10B981" },
}

/* ─── Category left-accent color ───────────────────────────────── */
const CATEGORY_ACCENT = {
  Food:           "#10B981",   // emerald green
  Hygiene:        "#3B82F6",   // blue
  Staff:          "#8B5CF6",   // purple
  Infrastructure: "#F59E0B",   // amber
  Other:          "#6B7280",   // grey
}

/* ─── Category icon (small inline SVG) ─────────────────────────── */
function CategoryIcon({ category }) {
  const size = 14
  const stroke = CATEGORY_ACCENT[category] ?? "#6B7280"
  const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }

  switch (category) {
    case "Food":
      return <svg {...props}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/><line x1="7" y1="2" x2="7" y2="11"/><path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>
    case "Hygiene":
      return <svg {...props}><path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/></svg>
    case "Staff":
      return <svg {...props}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    case "Infrastructure":
      return <svg {...props}><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
    default:
      return <svg {...props}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
  }
}

/* ─── Page ──────────────────────────────────────────────────────── */
export default function MyIssuesPage() {
  const [issues,  setIssues]  = useState([])
  const [loading, setLoading] = useState(true)

  const fetchIssues = async () => {
    const res  = await fetch("/api/issues")
    const data = await res.json()
    setIssues(data.issues || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchIssues()
    const interval = setInterval(fetchIssues, 10000)
    return () => clearInterval(interval)
  }, [])

  /* ── Loading skeleton ── */
  if (loading) {
    return (
      <>
        <style>{`
          @keyframes shimmer {
            0%   { background-position: -600px 0; }
            100% { background-position: 600px 0; }
          }
          .shimmer-bar {
            border-radius: 8px;
            background: linear-gradient(90deg,#f0f0f0 25%,#e4e4e4 50%,#f0f0f0 75%);
            background-size: 1200px 100%;
            animation: shimmer 1.5s infinite linear;
          }
        `}</style>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:28 }}>
            <div>
              <div className="shimmer-bar" style={{ width:120, height:22, marginBottom:8 }} />
              <div className="shimmer-bar" style={{ width:80,  height:12 }} />
            </div>
          </div>
          {[1,2,3].map(i => (
            <div key={i} style={{ background:"#fff", borderRadius:18, padding:"18px 18px 18px 22px", marginBottom:12,
              boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #F3F4F6", display:"flex", gap:12 }}>
              <div style={{ width:4, borderRadius:4, background:"#E5E7EB", alignSelf:"stretch" }} />
              <div style={{ flex:1 }}>
                <div className="shimmer-bar" style={{ width:"40%", height:14, marginBottom:10 }} />
                <div className="shimmer-bar" style={{ width:"80%", height:12, marginBottom:8 }} />
                <div className="shimmer-bar" style={{ width:"30%", height:10 }} />
              </div>
            </div>
          ))}
        </div>
      </>
    )
  }

  return (
    <>
      <style>{`
        .issue-card {
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }
        .issue-card:hover {
          box-shadow: 0 6px 24px rgba(0,0,0,0.10) !important;
          transform: translateY(-1px);
        }
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        .spin-slow { animation: spin-slow 4s linear infinite; }
      `}</style>

      <div style={{ maxWidth: 520, margin: "0 auto" }}>

        {/* ── Page header ──────────────────────────────────── */}
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:24, gap:12 }}>
          <div>
            <h1 style={{ fontSize:24, fontWeight:800, color:"#111827", margin:0 }}>My Issues</h1>
            <p style={{ fontSize:13, color:"#9ca3af", marginTop:4, fontWeight:500 }}>
              Track complaints you've submitted
            </p>
          </div>

          {/* Live-feed label — subdued, top-right */}
          <div style={{ display:"flex", alignItems:"center", gap:5, marginTop:4, flexShrink:0 }}>
            <svg className="spin-slow" width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round">
              <path d="M22 12a10 10 0 01-10 10A10 10 0 012 12" />
              <polyline points="22 12 18 8 14 12" />
            </svg>
            <span style={{ fontSize:11, color:"#CBD5E1", fontStyle:"italic", fontWeight:500 }}>
              live · 10s
            </span>
          </div>
        </div>

        {/* ── Empty state ───────────────────────────────────── */}
        {issues.length === 0 ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center",
            justifyContent:"center", paddingTop:56, paddingBottom:56, gap:14 }}>
            <div style={{
              width:90, height:90, borderRadius:"50%",
              background:"#fff",
              display:"flex", alignItems:"center", justifyContent:"center",
              boxShadow:"0 8px 32px rgba(0,0,0,0.07)",
            }}>
              {/* Inbox / letter tray icon */}
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB"
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/>
                <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/>
              </svg>
            </div>
            <p style={{ fontWeight:700, color:"#374151", fontSize:16, margin:0 }}>No issues yet</p>
            <p style={{ fontSize:13, color:"#9ca3af", fontWeight:500, textAlign:"center",
              maxWidth:220, margin:0, lineHeight:1.6 }}>
              Complaints you raise will appear here with live status updates.
            </p>
          </div>

        ) : (
          /* ── Issue cards list ─────────────────────────────── */
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {issues.map((issue) => {
              const status  = STATUS[issue.status] ?? STATUS["Pending"]
              const accent  = CATEGORY_ACCENT[issue.category] ?? "#6B7280"
              const dateStr = new Date(issue.createdAt).toLocaleDateString("en-IN", {
                day:"numeric", month:"short", year:"numeric"
              })

              return (
                <div
                  key={issue._id}
                  className="issue-card"
                  style={{
                    background: "#fff",
                    border: "1px solid #F3F4F6",
                    borderRadius: 18,
                    padding: "16px 18px 16px 0",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.055)",
                    display: "flex",
                    overflow: "hidden",
                  }}
                >
                  {/* ── Left accent bar ── */}
                  <div style={{
                    width: 4, flexShrink: 0,
                    background: accent,
                    borderRadius: "0 3px 3px 0",
                    marginRight: 16,
                    alignSelf: "stretch",
                  }} />

                  {/* ── Card body ── */}
                  <div style={{ flex: 1, minWidth: 0 }}>

                    {/* Top row: category + status badge */}
                    <div style={{ display:"flex", alignItems:"center",
                      justifyContent:"space-between", gap:8, marginBottom:8 }}>

                      {/* Category label with icon */}
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <CategoryIcon category={issue.category} />
                        <span style={{ fontWeight:800, color:"#111827", fontSize:14 }}>
                          {issue.category}
                        </span>
                      </div>

                      {/* Status pill */}
                      <span style={{
                        background: status.bg,
                        color: status.text,
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.04em",
                        padding: "4px 10px",
                        borderRadius: 999,
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        flexShrink: 0,
                      }}>
                        {/* Status dot */}
                        <span style={{
                          width: 6, height: 6, borderRadius: "50%",
                          background: status.dot, flexShrink: 0,
                        }} />
                        {issue.status}
                      </span>
                    </div>

                    {/* Food details sub-line */}
                    {issue.category === "Food" && issue.foodDetails?.day && (
                      <div style={{
                        display: "flex", alignItems: "center", gap: 6,
                        marginBottom: 6,
                      }}>
                        {[issue.foodDetails.day, issue.foodDetails.mealTime, issue.foodDetails.foodIssueType]
                          .filter(Boolean).map((tag, i) => (
                          <span key={i} style={{
                            background: "#FFF4E5",
                            color: "#B45309",
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: "0.05em",
                            padding: "2px 8px",
                            borderRadius: 999,
                          }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Description */}
                    <p style={{
                      fontSize: 13, color: "#6B7280", fontWeight: 500,
                      margin: 0, lineHeight: 1.55,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}>
                      {issue.description}
                    </p>

                    {/* Date row */}
                    <p style={{
                      fontSize: 11, color: "#D1D5DB", fontWeight: 600,
                      marginTop: 8, display: "flex", alignItems: "center", gap: 5,
                    }}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                        stroke="#D1D5DB" strokeWidth="2.2" strokeLinecap="round">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                      {dateStr}
                    </p>

                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}