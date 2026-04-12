"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const STATUS_META = {
  "Pending":     { bg:"#FFF4E5", text:"#B45309", dot:"#F59E0B" },
  "In Progress": { bg:"#EFF6FF", text:"#1D4ED8", dot:"#3B82F6" },
  "Resolved":    { bg:"#ECFDF5", text:"#065F46", dot:"#10B981" },
}

const CATEGORY_ACCENT = {
  Food:           "#10B981",
  Hygiene:        "#3B82F6",
  Staff:          "#8B5CF6",
  Infrastructure: "#F59E0B",
  Other:          "#6B7280",
}

function CategoryIcon({ cat }) {
  const c = CATEGORY_ACCENT[cat] ?? "#6B7280"
  const p = { width:13, height:13, viewBox:"0 0 24 24", fill:"none",
    stroke:c, strokeWidth:"2.4", strokeLinecap:"round", strokeLinejoin:"round" }
  switch (cat) {
    case "Food":          return <svg {...p}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/><line x1="7" y1="2" x2="7" y2="11"/><path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>
    case "Hygiene":       return <svg {...p}><path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/></svg>
    case "Staff":         return <svg {...p}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    case "Infrastructure":return <svg {...p}><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
    default:              return <svg {...p}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
  }
}

export default function WardenIssuesPage() {
  const [issues, setIssues] = useState([])
  const [analytics, setAnalytics] = useState(null) // New state for overview
  const [loading, setLoading] = useState(true)
  const [filter,  setFilter]  = useState("All")

  const fetchIssues = async () => {
    try {
      const res = await fetch("/api/issues")
      const data = await res.json()
      setIssues(data.issues || [])
      setAnalytics(data.analytics || null) // Capture analytics from API
    } catch (error) {
      console.error("Fetch error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchIssues()
    const interval = setInterval(fetchIssues, 10000)
    return () => clearInterval(interval)
  }, [])

  const updateStatus = async (issueId, newStatus) => {
    const res = await fetch(`/api/issues/${issueId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    })
  
    if (res.ok) {
      toast.success("Status updated!")
      // Refresh issues to update analytics totals simultaneously
      fetchIssues()
    } else {
      toast.error("Failed to update")
    }
  }

  const deleteIssue = async (issueId) => {
    const res = await fetch(`/api/issues/${issueId}`, { method: "DELETE" })
    if (res.ok) {
      toast.success("Issue removed!")
      fetchIssues()
    } else {
      toast.error("Failed to delete")
    }
  }

  const filtered = filter === "All" ? issues : issues.filter(i => i.status === filter)

  if (loading) {
    return (
      <>
        <style>{`
          @keyframes shimmer { 0%{background-position:-600px 0} 100%{background-position:600px 0} }
          .sk { border-radius:8px; background:linear-gradient(90deg,#f0f0f0 25%,#e4e4e4 50%,#f0f0f0 75%);
            background-size:1200px 100%; animation:shimmer 1.5s infinite linear; }
        `}</style>
        <div style={{ maxWidth:560, margin:"0 auto" }}>
          <div className="sk" style={{ height:120, borderRadius:24, marginBottom:22 }}/>
          {[1,2,3].map(i => (
            <div key={i} style={{ background:"#fff", borderRadius:20, padding:"18px 18px 18px 22px",
              marginBottom:12, boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #F3F4F6", display:"flex", gap:12 }}>
              <div style={{ width:4, borderRadius:4, background:"#E5E7EB", alignSelf:"stretch" }}/>
              <div style={{ flex:1 }}>
                <div className="sk" style={{ width:"40%", height:14, marginBottom:10 }}/>
                <div className="sk" style={{ width:"80%", height:12, marginBottom:8 }}/>
                <div className="sk" style={{ width:"30%", height:10 }}/>
              </div>
            </div>
          ))}
        </div>
      </>
    )
  }

  const pendingCount    = issues.filter(i => i.status === "Pending").length
  const inProgressCount = issues.filter(i => i.status === "In Progress").length
  const resolvedCount   = issues.filter(i => i.status === "Resolved").length

  return (
    <>
      <style>{`
        @keyframes bannerShimmer { 0%{transform:translateX(-100%) skewX(-15deg)} 100%{transform:translateX(300%) skewX(-15deg)} }
        @keyframes pulseDot { 0%,100%{box-shadow:0 0 0 0 rgba(110,231,183,0.7)} 70%{box-shadow:0 0 0 8px rgba(110,231,183,0)} }
        .pulse-dot { animation: pulseDot 2s ease-out infinite; }

        .issue-card {
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out, border-color 0.3s ease-in-out;
          position: relative;
        }
        .issue-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 0 0 2px #000, 0 12px 40px rgba(5,150,105,0.20), 0 4px 16px rgba(0,0,0,0.10) !important;
        }

        .filter-btn {
          padding: 7px 16px; border-radius: 10px; font-size: 12px; font-weight: 700;
          cursor: pointer; transition: all 0.25s ease; border: 1.5px solid transparent; white-space: nowrap;
        }
        .filter-btn.active  { background:#10392E; color:#fff; box-shadow:0 4px 14px rgba(16,57,46,0.35); }
        .filter-btn.inactive { background:#fff; color:#374151; border-color:#E5E7EB; }
        .filter-btn.inactive:hover { border-color:#059669; color:#059669; }
        .qa-btn {
          display:flex; align-items:center; gap:7px; width:100%; padding:8px 12px;
          border-radius:9px; font-size:12px; font-weight:700; color:#f8fafc;
          background:transparent; border:none; cursor:pointer; text-align:left;
          transition: background 0.18s ease;
        }
        .qa-btn:hover { background: rgba(255,255,255,0.10); }
        .status-select {
          font-size:12px; font-weight:700; border:1.5px solid #E5E7EB; border-radius:9px;
          padding:5px 24px 5px 10px; outline:none; background:#F8FAFC; color:#111827;
          cursor:pointer; transition:border-color 0.2s ease; appearance:none;
        }
        .status-select:hover { border-color:#059669; }
        .status-select:focus { border-color:#059669; box-shadow:0 0 0 3px rgba(5,150,105,0.12); }
        .delete-btn {
          font-size:11px; font-weight:700; color:#DC2626;
          border:1px solid #FECACA; padding:4px 12px; border-radius:8px;
          background:transparent; cursor:pointer;
          transition: background 0.18s, transform 0.18s;
        }
        .delete-btn:hover { background:#FEF2F2; transform:scale(1.04); }
      `}</style>

      <div style={{ maxWidth:560, margin:"0 auto" }}>

        {/* ── Banner ── */}
        <div style={{
          position:"relative", overflow:"hidden",
          background:"linear-gradient(135deg, #10392E 0%, #064e3b 45%, #065f46 100%)",
          borderRadius:28, padding:"24px 24px 22px", marginBottom:22,
          boxShadow:"0 20px 56px rgba(16,57,46,0.55)",
        }}>
          <div style={{ position:"absolute", inset:0, backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`, borderRadius:28, pointerEvents:"none", zIndex:0 }}/>
          <div style={{ position:"absolute", top:-50, right:-50, width:180, height:180, borderRadius:"50%", background:"rgba(16,185,129,0.12)", filter:"blur(8px)", zIndex:0 }}/>
          <div style={{ position:"absolute", inset:0, overflow:"hidden", borderRadius:28, pointerEvents:"none", zIndex:1 }}>
            <div style={{ position:"absolute", top:0, left:0, width:"38%", height:"100%", background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.05),transparent)", animation:"bannerShimmer 5s ease-in-out infinite" }}/>
          </div>
          <div style={{ position:"absolute", bottom:0, left:0, right:0, height:1, background:"linear-gradient(to right,transparent,rgba(110,231,183,0.4),transparent)", zIndex:1 }}/>
          <div style={{ position:"relative", zIndex:2 }}>
            <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:10 }}>
              <span className="pulse-dot" style={{ width:7, height:7, borderRadius:"50%", background:"#6ee7b7", flexShrink:0 }}/>
              <span style={{ fontSize:9, fontWeight:900, letterSpacing:"0.32em", textTransform:"uppercase", color:"#6ee7b7" }}>Warden Portal</span>
            </div>
            <h1 style={{ fontSize:28, fontWeight:900, color:"#f8fafc", margin:0, letterSpacing:"-0.01em" }}>Student Issues</h1>
            <p style={{ color:"rgba(167,243,208,0.70)", fontSize:13, fontWeight:500, margin:"4px 0 16px" }}>{issues.length} total · auto-updates every 10s</p>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
              {[{ label:"Pending", n:pendingCount, color:"#FCD34D" }, { label:"In Progress", n:inProgressCount, color:"#93C5FD" }, { label:"Resolved", n:resolvedCount, color:"#6EE7B7" }].map(s => (
                <div key={s.label} style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.10)", backdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,0.12)", padding:"5px 12px", borderRadius:999 }}>
                  <span style={{ width:6, height:6, borderRadius:"50%", background:s.color, flexShrink:0 }}/>
                  <span style={{ fontSize:12, fontWeight:700, color:"#fff" }}>{s.n}</span>
                  <span style={{ fontSize:10, fontWeight:500, color:"rgba(255,255,255,0.55)" }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Filter row ── */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:8, marginBottom:18, overflowX:"auto", paddingBottom:2 }}>
          <div style={{ display:"flex", gap:7 }}>
            {["All","Pending","In Progress","Resolved"].map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`filter-btn ${filter === f ? "active" : "inactive"}`}>{f}</button>
            ))}
          </div>
          <span style={{ fontSize:11, fontWeight:800, color:"#10392E", letterSpacing:"0.12em", textTransform:"uppercase", whiteSpace:"nowrap", flexShrink:0 }}>{filtered.length} shown</span>
        </div>

        {/* ── Empty state ── */}
        {filtered.length === 0 ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", paddingTop:56, paddingBottom:56, gap:14 }}>
            <div style={{ width:88, height:88, borderRadius:"50%", background:"#fff", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 8px 32px rgba(0,0,0,0.07)" }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <p style={{ fontWeight:800, color:"#000", fontSize:16, margin:0 }}>No issues found</p>
            <p style={{ fontSize:13, color:"#9ca3af", fontWeight:500, textAlign:"center", maxWidth:200, margin:0, lineHeight:1.6 }}>All clear for the <strong>{filter}</strong> filter!</p>
          </div>
        ) : (
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {filtered.map((issue) => {
              const sm     = STATUS_META[issue.status] ?? STATUS_META["Pending"]
              const accent = CATEGORY_ACCENT[issue.category] ?? "#6B7280"
              const date   = new Date(issue.createdAt).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })
              return (
                <div key={issue._id} className="issue-card" style={{ background:"#fff", border:"1.5px solid #F3F4F6", borderRadius:20, padding:"16px 18px 16px 0", boxShadow:"0 2px 12px rgba(0,0,0,0.055)", display:"flex", overflow:"visible" }}>
                  <div style={{ width:4, flexShrink:0, background:accent, borderRadius:"0 3px 3px 0", marginRight:16, alignSelf:"stretch" }}/>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:8, marginBottom:8 }}>
                      <div>
                        <p style={{ fontWeight:900, color:"#000000", fontSize:15, margin:0 }}>{issue.studentName}</p>
                        <span style={{ display:"inline-flex", alignItems:"center", gap:4, background:`${accent}18`, color:accent, fontSize:10, fontWeight:800, padding:"2px 8px", borderRadius:999, marginTop:4, letterSpacing:"0.05em" }}>
                          <CategoryIcon cat={issue.category}/>{issue.category}
                        </span>
                      </div>
                      <span style={{ background:sm.bg, color:sm.text, fontSize:10, fontWeight:800, padding:"4px 10px", borderRadius:999, display:"flex", alignItems:"center", gap:5, flexShrink:0 }}>
                        <span style={{ width:5, height:5, borderRadius:"50%", background:sm.dot, flexShrink:0 }}/>{issue.status}
                      </span>
                    </div>
                    {issue.category === "Food" && issue.foodDetails?.day && (
                      <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:6 }}>
                        {[issue.foodDetails.day, issue.foodDetails.mealTime, issue.foodDetails.foodIssueType].filter(Boolean).map((t,i) => (
                          <span key={i} style={{ background:"#FFF4E5", color:"#B45309", fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:999 }}>{t}</span>
                        ))}
                      </div>
                    )}
                    <p style={{ fontSize:13, color:"#374151", fontWeight:500, margin:"0 0 10px", lineHeight:1.55, display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{issue.description}</p>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:8, flexWrap:"wrap" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <span style={{ fontSize:11, fontWeight:700, color:"#000" }}>Status:</span>
                        <div style={{ position:"relative" }}>
                          <select className="status-select" value={issue.status} onChange={e => updateStatus(issue._id, e.target.value)}>
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                          </select>
                          <svg style={{ position:"absolute", right:7, top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }} width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>
                        </div>
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <span style={{ fontSize:11, color:"#9CA3AF", fontWeight:600, display:"flex", alignItems:"center", gap:4 }}>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>{date}
                        </span>
                        {/* Warden-only: delete resolved issues */}
                        {issue.status === "Resolved" && (
                          <button className="delete-btn" onClick={() => deleteIssue(issue._id)}>Remove</button>
                        )}
                      </div>
                    </div>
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