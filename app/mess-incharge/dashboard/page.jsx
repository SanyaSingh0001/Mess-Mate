"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

/* ─── Real SVG icons per card ───────────────────────────────────── */
function IconSkip() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18.06 22.99h1.66c.84 0 1.53-.64 1.63-1.46L23 5.05h-5V1h-1.97v4.05h-4.97l.3 2.34c1.71.47 3.31 1.32 4.27 2.26"/>
      <path d="M1 21.99V21h15.03v.99c0 .55-.45 1-1.01 1H2.01c-.56 0-1.01-.45-1.01-1z"/>
      <path d="M15.03 15c0-3.5-3.94-5-8.36-5-4.42 0-5.67 1.79-5.67 5v.99"/>
    </svg>
  )
}
function IconIssues() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  )
}
function IconMenu() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
      <line x1="8" y1="14" x2="16" y2="14"/>
      <line x1="8" y1="18" x2="13" y2="18"/>
    </svg>
  )
}
function IconNGO() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87"/>
      <path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  )
}

export default function MessInchargeDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [skipData,   setSkipData]   = useState(null)
  const [issueCount, setIssueCount] = useState(0)
  // Track which card is hovered (for tooltip)
  const [hoveredCard, setHoveredCard] = useState(null)

  useEffect(() => {
    if (status === "unauthenticated") { router.push("/login"); return }
    if (status === "authenticated") {
      if (session?.user?.role !== "mess_incharge") { router.push("/login"); return }
      fetchStats()
    }
  }, [status, session])

  const fetchStats = async () => {
    try {
      const [skipRes, issueRes] = await Promise.all([
        fetch("/api/skip-meal"),
        fetch("/api/issues")
      ])
      const skipJson  = await skipRes.json()
      const issueJson = await issueRes.json()
      setSkipData(skipJson)
      setIssueCount(issueJson.issues?.length || 0)
    } catch (err) {
      console.log("Stats fetch error:", err)
    }
  }

  // ── Loading ──
  if (status === "loading") {
    return (
      <div style={{ display:"flex", justifyContent:"center", alignItems:"center", height:256 }}>
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:12 }}>
          <div style={{
            width:40, height:40, borderRadius:"50%",
            border:"3px solid #10b981",
            borderTopColor:"transparent",
            animation:"spin 0.8s linear infinite",
          }} />
          <p style={{ color:"#64748b", fontSize:14, fontWeight:500 }}>Loading...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  if (!session) return null

  // ── Card definitions (logic untouched) ──
  const cards = [
    {
      id: "skip",
      href: "/mess-incharge/skip-data",
      Icon: IconSkip,
      title: "Skip Meal Data",
      desc:  "See how many students skipping today",
      stat:  skipData?.currentMeal
               ? `${skipData.count} skipping ${skipData.currentMeal}`
               : "No active slot",
      tooltip: skipData?.currentMeal
               ? `${skipData.count} students skipping — ${(skipData.totalStudents||0) - skipData.count} eating now`
               : "No active meal slot right now",
      accentColor: "#f97316",
      accentBg:    "rgba(249,115,22,0.12)",
      borderActive:"#fb923c",
    },
    {
      id: "issues",
      href: "/mess-incharge/issues",
      Icon: IconIssues,
      title: "Student Issues",
      desc:  "View and update complaints",
      stat:  `${issueCount} total issues`,
      tooltip: `${issueCount} complaint${issueCount !== 1 ? "s" : ""} on record — click to review`,
      accentColor: "#ef4444",
      accentBg:    "rgba(239,68,68,0.12)",
      borderActive:"#f87171",
    },
    {
      id: "menu",
      href: "/mess-incharge/menu",
      Icon: IconMenu,
      title: "Weekly Menu",
      desc:  "View and add menu items",
      stat:  "Tap to manage",
      tooltip: "Add or update daily meal items for any slot",
      accentColor: "#10b981",
      accentBg:    "rgba(16,185,129,0.12)",
      borderActive:"#34d399",
    },
    {
      id: "ngo",
      href: "/mess-incharge/ngo-connect",
      Icon: IconNGO,
      title: "NGO Connect",
      desc:  "Find NGOs for surplus food",
      stat:  "Find nearby NGOs",
      tooltip: "Connect with local NGOs to donate surplus food",
      accentColor: "#3b82f6",
      accentBg:    "rgba(59,130,246,0.12)",
      borderActive:"#60a5fa",
    },
  ]

  return (
    <>
      <style>{`
        /* ── Spin ── */
        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── Banner shimmer ── */
        @keyframes shimmer {
          0%   { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(300%)  skewX(-15deg); }
        }

        /* ── Card hover lift ── */
        .mi-card {
          transition: transform 0.3s ease-in-out,
                      box-shadow 0.3s ease-in-out,
                      border-color 0.3s ease-in-out;
          position: relative;
        }
        .mi-card:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 16px 40px rgba(16,185,129,0.18), 0 4px 12px rgba(0,0,0,0.15) !important;
        }
        .mi-card:active {
          transform: scale(0.97);
          transition-duration: 0.12s;
        }

        /* ── Icon wiggle on card hover ── */
        @keyframes wiggle {
          0%,100% { transform: rotate(0deg) scale(1); }
          20%      { transform: rotate(-12deg) scale(1.15); }
          40%      { transform: rotate(10deg) scale(1.12); }
          60%      { transform: rotate(-6deg) scale(1.08); }
          80%      { transform: rotate(4deg) scale(1.05); }
        }
        .mi-card:hover .card-icon-wrap {
          animation: wiggle 0.55s ease-in-out;
        }

        /* ── Tooltip fade+slide ── */
        .card-tooltip {
          position: absolute;
          bottom: calc(100% + 10px);
          left: 50%;
          transform: translateX(-50%) translateY(6px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s ease, transform 0.25s ease;
          z-index: 100;
          white-space: nowrap;
        }
        .mi-card:hover .card-tooltip {
          opacity: 1;
          transform: translateX(-50%) translateY(0px);
        }

        /* ── Arrow push ── */
        .card-arrow {
          transition: transform 0.25s ease, opacity 0.25s ease;
          opacity: 0.4;
        }
        .mi-card:hover .card-arrow {
          transform: translateX(5px);
          opacity: 1;
        }

        /* ── Floating orb parallax ── */
        @keyframes floatOrb {
          0%,100% { transform: translateY(0) scale(1); }
          50%      { transform: translateY(-12px) scale(1.04); }
        }
        .banner-orb { animation: floatOrb 5s ease-in-out infinite; }

        /* ── Pulse dot ── */
        @keyframes pulseDot {
          0%,100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.7); }
          70%      { box-shadow: 0 0 0 8px rgba(16,185,129,0); }
        }
        .pulse-dot { animation: pulseDot 2s ease-out infinite; }
      `}</style>

      <div style={{ maxWidth:520, margin:"0 auto" }}>

        {/* ═══ GLASSMORPHISM WELCOME BANNER ═══════════════════════ */}
        <div style={{
          position: "relative",
          background: "linear-gradient(135deg, #059669 0%, #0d9488 60%, #0f766e 100%)",
          borderRadius: 24,
          padding: "24px 24px",
          marginBottom: 24,
          overflow: "hidden",
          boxShadow: "0 16px 48px rgba(5,150,105,0.40)",
        }}>
          {/* Floating orb BG decorations */}
          <div className="banner-orb" style={{
            position:"absolute", top:-40, right:-40,
            width:140, height:140, borderRadius:"50%",
            background:"rgba(255,255,255,0.08)",
            filter:"blur(2px)",
          }} />
          <div style={{
            position:"absolute", bottom:-30, left:-20,
            width:100, height:100, borderRadius:"50%",
            background:"rgba(255,255,255,0.05)",
          }} />
          {/* Shimmer sweep */}
          <div style={{
            position:"absolute", inset:0, overflow:"hidden", borderRadius:24, pointerEvents:"none",
          }}>
            <div style={{
              position:"absolute", top:0, left:0, width:"40%", height:"100%",
              background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)",
              animation:"shimmer 4s ease-in-out infinite",
            }} />
          </div>
          {/* Bottom edge glow */}
          <div style={{
            position:"absolute", bottom:0, left:0, right:0, height:1,
            background:"linear-gradient(to right,transparent,rgba(167,243,208,0.5),transparent)",
          }} />

          {/* Content */}
          <div style={{ position:"relative", zIndex:1 }}>
            {/* Portal tag */}
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10 }}>
              <span className="pulse-dot" style={{
                width:7, height:7, borderRadius:"50%", background:"#6ee7b7", flexShrink:0,
              }} />
              <span style={{ fontSize:9, fontWeight:900, letterSpacing:"0.32em",
                textTransform:"uppercase", color:"#a7f3d0" }}>
                Mess Incharge Portal
              </span>
            </div>

            <p style={{ color:"rgba(209,250,229,0.8)", fontSize:13, fontWeight:500, margin:0 }}>
              Welcome back,
            </p>
            <h1 style={{ fontSize:26, fontWeight:900, color:"#f8fafc", margin:"4px 0 2px", letterSpacing:"-0.01em" }}>
              {session.user.name} 👋
            </h1>
            <p style={{ color:"rgba(167,243,208,0.75)", fontSize:13, fontWeight:500, margin:0 }}>
              Mess Incharge Panel
            </p>

            {/* Quick stat chip — only when meal is active */}
            {skipData?.currentMeal && (
              <div style={{
                marginTop:16,
                background:"rgba(255,255,255,0.15)",
                backdropFilter:"blur(12px)",
                border:"1px solid rgba(255,255,255,0.2)",
                borderRadius:16,
                padding:"12px 16px",
                display:"flex",
                gap:20,
              }}>
                <div>
                  <p style={{ fontSize:9, color:"rgba(209,250,229,0.7)", fontWeight:700,
                    letterSpacing:"0.15em", textTransform:"uppercase", margin:0 }}>
                    Active Slot
                  </p>
                  <p style={{ fontWeight:900, fontSize:18, color:"#fff", margin:"2px 0 0" }}>
                    {skipData.currentMeal}
                  </p>
                </div>
                <div style={{ width:1, background:"rgba(255,255,255,0.15)" }} />
                <div>
                  <p style={{ fontSize:9, color:"rgba(209,250,229,0.7)", fontWeight:700,
                    letterSpacing:"0.15em", textTransform:"uppercase", margin:0 }}>
                    Skipping
                  </p>
                  <p style={{ fontWeight:900, fontSize:18, color:"#fff", margin:"2px 0 0" }}>
                    {skipData.count}
                    <span style={{ fontSize:12, fontWeight:500, color:"rgba(209,250,229,0.7)", marginLeft:4 }}>
                      / {skipData.totalStudents || "—"} students
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ═══ SECTION LABEL ══════════════════════════════════════ */}
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
          <p style={{ fontSize:10, fontWeight:900, color:"#64748b",
            letterSpacing:"0.25em", textTransform:"uppercase", margin:0 }}>
            Quick Actions
          </p>
          <div style={{ flex:1, height:1, background:"linear-gradient(to right, #e2e8f0, transparent)" }} />
        </div>

        {/* ═══ CARDS ══════════════════════════════════════════════ */}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {cards.map((card) => {
            const isHovered = hoveredCard === card.id
            return (
              <Link
                key={card.href}
                href={card.href}
                className="mi-card"
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: "#fff",
                  border: `1.5px solid ${isHovered ? card.borderActive : "#E2E8F0"}`,
                  borderRadius: 20,
                  padding: "16px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  textDecoration: "none",
                  overflow: "visible",
                }}
              >
                {/* ── Glassmorphism tooltip ── */}
                <div className="card-tooltip">
                  <div style={{
                    background: "rgba(15,23,42,0.85)",
                    backdropFilter: "blur(12px)",
                    border: `1px solid ${card.accentColor}55`,
                    borderRadius: 10,
                    padding: "7px 13px",
                    boxShadow: `0 4px 20px rgba(0,0,0,0.25), 0 0 0 1px ${card.accentColor}22`,
                  }}>
                    <p style={{ color:"#f8fafc", fontSize:12, fontWeight:600, margin:0 }}>
                      {card.tooltip}
                    </p>
                    {/* Tooltip caret */}
                    <div style={{
                      position:"absolute", bottom:-6, left:"50%",
                      transform:"translateX(-50%)",
                      width:0, height:0,
                      borderLeft:"6px solid transparent",
                      borderRight:"6px solid transparent",
                      borderTop:`6px solid rgba(15,23,42,0.85)`,
                    }} />
                  </div>
                </div>

                {/* ── Icon circle ── */}
                <div
                  className="card-icon-wrap"
                  style={{
                    width:52, height:52, borderRadius:16, flexShrink:0,
                    background: card.accentBg,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color: card.accentColor,
                    boxShadow: isHovered ? `0 4px 16px ${card.accentColor}44` : "none",
                    transition: "box-shadow 0.3s ease",
                  }}
                >
                  <card.Icon />
                </div>

                {/* ── Text ── */}
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontWeight:800, color:"#111827", fontSize:15, margin:0 }}>
                    {card.title}
                  </p>
                  <p style={{ fontSize:12, color:"#64748b", margin:"3px 0 0", fontWeight:500 }}>
                    {card.desc}
                  </p>
                  {/* Live stat chip */}
                  <div style={{
                    display:"inline-flex", alignItems:"center", gap:5,
                    marginTop:6,
                    background: card.accentBg,
                    borderRadius:999,
                    padding:"2px 10px",
                  }}>
                    <span style={{
                      width:5, height:5, borderRadius:"50%",
                      background:card.accentColor, flexShrink:0,
                    }} />
                    <span style={{ fontSize:11, fontWeight:700, color:card.accentColor }}>
                      {card.stat}
                    </span>
                  </div>
                </div>

                {/* ── Arrow ── */}
                <span className="card-arrow" style={{ fontSize:18, color:card.accentColor }}>
                  →
                </span>
              </Link>
            )
          })}
        </div>

      </div>
    </>
  )
}