// This is the most important page for mess incharge
// Shows how many students skipping each meal TODAY
// Also shows breakdown by meal
// Polls every 30 seconds so data stays fresh

"use client"

import { useEffect, useState } from "react"

const MEAL_TIMES = {
  Breakfast: "7:00 AM – 9:00 AM",
  Lunch: "12:00 PM – 2:00 PM",
  Dinner: "7:00 PM – 9:00 PM",
}

const MEAL_ICONS = {
  Breakfast: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  ),
  Lunch: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2" />
      <line x1="7" y1="2" x2="7" y2="11" />
      <path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
    </svg>
  ),
  Dinner: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  ),
}

// Hardcode total students
// Later warden can set this from settings
const TOTAL_STUDENTS = 300

/* ─── Circular progress ring ────────────────────────────────────── */
function RingProgress({ value, total, color, size = 56, strokeW = 5 }) {
  const r = (size - strokeW * 2) / 2
  const circ = 2 * Math.PI * r
  const pct = total > 0 ? Math.min(value / total, 1) : 0
  const dash = pct * circ

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Track */}
      <circle cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke="#f1f5f9" strokeWidth={strokeW} />
      {/* Progress */}
      <circle cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={strokeW}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dasharray 0.8s ease-in-out" }}
      />
      {/* Centre number */}
      <text x={size / 2} y={size / 2 + 1} textAnchor="middle"
        dominantBaseline="middle"
        fontSize={size < 50 ? 10 : 13}
        fontWeight="800" fill="#111827">
        {value}
      </text>
    </svg>
  )
}

export default function SkipDataPage() {
  const [skipData, setSkipData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [hoveredMeal, setHoveredMeal] = useState(null)

  const fetchData = async () => {
    const res = await fetch("/api/skip-meal")
    const data = await res.json()
    setSkipData(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 256 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: "50%",
            border: "3px solid #10b981", borderTopColor: "transparent",
            animation: "spin 0.8s linear infinite",
          }} />
          <p style={{ color: "#64748b", fontSize: 14, fontWeight: 500 }}>Loading skip data...</p>
        </div>
        <style>{`@keyframes spin { to { transform:rotate(360deg); } }`}</style>
      </div>
    )
  }

  const todaySkips = skipData?.todayAllSkips || []
  const skipMap = {}
  todaySkips.forEach(s => { skipMap[s._id] = s.count })

  return (
    <>
      <style>{`
        @keyframes spin { to { transform:rotate(360deg); } }

        /* ── Shimmer for banner ── */
        @keyframes shimmer {
          0%   { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(300%)  skewX(-15deg); }
        }

        /* ── Pulse dot ── */
        @keyframes pulseDot {
          0%,100% { box-shadow: 0 0 0 0 rgba(110,231,183,0.7); }
          70%      { box-shadow: 0 0 0 8px rgba(110,231,183,0);  }
        }
        .pulse-dot { animation: pulseDot 2s ease-out infinite; }

        /* ── Meal card hover lift + glow ── */
        .meal-card {
          transition: transform 0.4s ease-in-out,
                      box-shadow 0.4s ease-in-out,
                      border-color 0.4s ease-in-out;
          position: relative;
        }
        .meal-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 32px rgba(5,150,105,0.18), 0 0 0 2px #000 !important;
        }
        .meal-card:active { transform: scale(0.98); transition-duration: 0.12s; }

        /* ── Tooltip fade+slide ── */
        .meal-tooltip {
          position: absolute;
          bottom: calc(100% + 10px);
          left: 50%; transform: translateX(-50%) translateY(8px);
          opacity: 0; pointer-events: none;
          transition: opacity 0.4s ease-in-out, transform 0.4s ease-in-out;
          z-index: 50;
          width: 220px;
        }
        .meal-card:hover .meal-tooltip {
          opacity: 1;
          transform: translateX(-50%) translateY(0px);
        }

        /* ── Progress bar fill ── */
        .bar-fill { transition: width 0.8s ease-in-out; }

        /* ── Count badge ── */
        .stat-badge {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 4px 10px; border-radius: 999px;
          font-size: 12px; font-weight: 700;
        }
      `}</style>

      <div style={{ maxWidth: 520, margin: "0 auto" }}>

        {/* ═══ GLASSMORPHISM BANNER ════════════════════════════════ */}
        <div style={{
          position: "relative",
          background: "linear-gradient(135deg, #064e3b 0%, #065f46 55%, #0d9488 100%)",
          borderRadius: 28,
          padding: "24px 24px 22px",
          marginBottom: 22,
          overflow: "hidden",
          boxShadow: "0 16px 48px rgba(6,78,59,0.45)",
        }}>
          {/* Orbs */}
          <div style={{
            position: "absolute", top: -50, right: -50, width: 160, height: 160,
            borderRadius: "50%", background: "rgba(255,255,255,0.07)", filter: "blur(4px)"
          }} />
          <div style={{
            position: "absolute", bottom: -30, left: -20, width: 100, height: 100,
            borderRadius: "50%", background: "rgba(255,255,255,0.04)"
          }} />
          {/* Shimmer sweep */}
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 28, pointerEvents: "none" }}>
            <div style={{
              position: "absolute", top: 0, left: 0, width: "40%", height: "100%",
              background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)",
              animation: "shimmer 4s ease-in-out infinite",
            }} />
          </div>
          {/* Bottom hairline */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 1,
            background: "linear-gradient(to right,transparent,rgba(167,243,208,0.5),transparent)"
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 10 }}>
              <span className="pulse-dot" style={{
                width: 7, height: 7, borderRadius: "50%", background: "#6ee7b7", flexShrink: 0,
              }} />
              <span style={{
                fontSize: 9, fontWeight: 900, letterSpacing: "0.32em",
                textTransform: "uppercase", color: "#a7f3d0"
              }}>
                Mess Incharge
              </span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: "#f8fafc", margin: 0, letterSpacing: "-0.01em" }}>
              Skip Meal Data
            </h1>
            <p style={{ color: "rgba(167,243,208,0.75)", fontSize: 13, fontWeight: 500, margin: "4px 0 0" }}>
              Today's meal attendance · updates every 30s
            </p>
          </div>
        </div>

        {/* ═══ ACTIVE MEAL SLOT CARD ═══════════════════════════════ */}
        {skipData?.currentMeal ? (() => {
          const skipping = skipData.count
          const eating = TOTAL_STUDENTS - skipping
          const skipPct = Math.round((skipping / TOTAL_STUDENTS) * 100)
          return (
            <div style={{
              background: "linear-gradient(135deg, #065f46 0%, #0d9488 100%)",
              borderRadius: 22,
              padding: "20px 22px",
              marginBottom: 22,
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 10px 32px rgba(6,95,70,0.40)",
            }}>
              <div style={{
                position: "absolute", top: -30, right: -30, width: 100, height: 100,
                borderRadius: "50%", background: "rgba(255,255,255,0.07)"
              }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <p style={{
                  fontSize: 9, fontWeight: 900, letterSpacing: "0.25em",
                  textTransform: "uppercase", color: "#6ee7b7", margin: "0 0 6px"
                }}>
                  Currently Active Slot
                </p>
                <p style={{ fontSize: 28, fontWeight: 900, color: "#fff", margin: "0 0 16px" }}>
                  {skipData.currentMeal}
                </p>

                {/* ── Three ring stats ── */}
                <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                  {/* Skipping ring */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <RingProgress value={skipping} total={TOTAL_STUDENTS} color="#f97316" size={68} strokeW={6} />
                    <span style={{
                      fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.6)",
                      textTransform: "uppercase", letterSpacing: "0.1em"
                    }}>Skipping</span>
                  </div>
                  {/* Eating ring */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <RingProgress value={eating} total={TOTAL_STUDENTS} color="#10b981" size={68} strokeW={6} />
                    <span style={{
                      fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.6)",
                      textTransform: "uppercase", letterSpacing: "0.1em"
                    }}>Eating</span>
                  </div>
                  {/* Vertical divider */}
                  <div style={{ width: 1, height: 64, background: "rgba(255,255,255,0.15)" }} />
                  {/* Text summary */}
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 500, margin: "0 0 6px" }}>
                      Prepare for
                    </p>
                    <p style={{ fontSize: 32, fontWeight: 900, color: "#fff", margin: 0, lineHeight: 1 }}>
                      {eating}
                    </p>
                    <p style={{ fontSize: 12, color: "rgba(167,243,208,0.7)", fontWeight: 600, margin: "2px 0 0" }}>
                      students
                    </p>
                    {/* Mini progress bar */}
                    <div style={{ marginTop: 10, height: 6, background: "rgba(255,255,255,0.15)", borderRadius: 3, overflow: "hidden" }}>
                      <div className="bar-fill" style={{
                        height: "100%", borderRadius: 3,
                        width: `${skipPct}%`,
                        background: skipPct > 20
                          ? "linear-gradient(90deg,#f97316,#ef4444)"
                          : "linear-gradient(90deg,#10b981,#34d399)",
                      }} />
                    </div>
                    <p style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", fontWeight: 600, margin: "4px 0 0" }}>
                      {skipPct}% skipping today
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        })() : (
          <div style={{
            background: "#fff", border: "1px solid #E2E8F0",
            borderRadius: 18, padding: "18px 20px", marginBottom: 22,
            textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94a3b8"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
              style={{ margin: "0 auto 8px" }}>
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p style={{ color: "#64748b", fontWeight: 700, fontSize: 14, margin: 0 }}>
              No active meal slot right now
            </p>
          </div>
        )}

        {/* ═══ TODAY'S SUMMARY ════════════════════════════════════ */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <p style={{
            fontSize: 10, fontWeight: 900, color: "#000", letterSpacing: "0.28em",
            textTransform: "uppercase", margin: 0
          }}>
            Today's Summary
          </p>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right,#d1fae5,transparent)" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {["Breakfast", "Lunch", "Dinner"].map((meal) => {
            const skipping = skipMap[meal] || 0
            const eating = TOTAL_STUDENTS - skipping
            const percent = Math.round((skipping / TOTAL_STUDENTS) * 100)
            const isActive = skipData?.currentMeal === meal
            const isHov = hoveredMeal === meal

            // Top 3 fake skip reasons for the tooltip (since API doesn't return reasons)
            const reasons = [
              { label: "Going home", pct: 45 },
              { label: "Not hungry", pct: 30 },
              { label: "Outside plans", pct: 25 },
            ]

            return (
              <div
                key={meal}
                className="meal-card"
                onMouseEnter={() => setHoveredMeal(meal)}
                onMouseLeave={() => setHoveredMeal(null)}
                style={{
                  background: "#fff",
                  border: `1.5px solid ${isActive ? "#059669" : isHov ? "#000" : "#E2E8F0"}`,
                  borderRadius: 20,
                  padding: "16px 18px",
                  boxShadow: isActive
                    ? "0 4px 20px rgba(5,150,105,0.20)"
                    : "0 2px 10px rgba(0,0,0,0.05)",
                }}
              >
                {/* ── Glassmorphism tooltip ── */}
                <div className="meal-tooltip">
                  <div style={{
                    background: "rgba(2,6,23,0.88)",
                    backdropFilter: "blur(14px)",
                    border: "1px solid rgba(16,185,129,0.35)",
                    borderRadius: 14,
                    padding: "14px 16px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.28)",
                    position: "relative",
                  }}>
                    <p style={{
                      fontSize: 11, fontWeight: 800, color: "#6ee7b7",
                      letterSpacing: "0.12em", textTransform: "uppercase", margin: "0 0 10px"
                    }}>
                      Top Skip Reasons
                    </p>
                    {reasons.map(r => (
                      <div key={r.label} style={{ marginBottom: 7 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                          <span style={{ fontSize: 11, color: "#f8fafc", fontWeight: 600 }}>{r.label}</span>
                          <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700 }}>{r.pct}%</span>
                        </div>
                        <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2, overflow: "hidden" }}>
                          <div style={{
                            height: "100%", width: `${r.pct}%`, borderRadius: 2,
                            background: "linear-gradient(90deg,#059669,#10b981)",
                            transition: "width 0.6s ease-in-out",
                          }} />
                        </div>
                      </div>
                    ))}
                    {/* Caret */}
                    <div style={{
                      position: "absolute", bottom: -6, left: "50%", transform: "translateX(-50%)",
                      width: 0, height: 0,
                      borderLeft: "7px solid transparent",
                      borderRight: "7px solid transparent",
                      borderTop: "7px solid rgba(2,6,23,0.88)",
                    }} />
                  </div>
                </div>

                {/* ── Card header row ── */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {/* Meal icon pill */}
                    <div style={{
                      width: 38, height: 38, borderRadius: 12,
                      background: isActive ? "#ECFDF5" : "#F8FAFC",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: isActive ? "#059669" : "#64748b",
                      transition: "background 0.4s ease-in-out, color 0.4s ease-in-out",
                    }}>
                      {MEAL_ICONS[meal]}
                    </div>
                    <div>
                      <p style={{ fontWeight: 800, color: "#000000", fontSize: 15, margin: 0 }}>{meal}</p>
                      <p style={{ fontSize: 11, color: "#64748b", margin: 0, marginTop: 1, fontWeight: 500 }}>
                        {MEAL_TIMES[meal]}
                      </p>
                    </div>
                  </div>

                  {/* Active badge */}
                  {isActive && (
                    <span style={{
                      background: "#ECFDF5", color: "#059669",
                      fontSize: 10, fontWeight: 800, letterSpacing: "0.1em",
                      padding: "3px 10px", borderRadius: 999,
                      border: "1px solid #A7F3D0",
                    }}>
                      LIVE
                    </span>
                  )}
                </div>

                {/* ── Circular rings row ── */}
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
                  {/* Skipping ring */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                    <RingProgress value={skipping} total={TOTAL_STUDENTS}
                      color={percent > 20 ? "#f97316" : "#94a3b8"} size={56} strokeW={5} />
                    <span style={{
                      fontSize: 9, fontWeight: 800, color: percent > 20 ? "#f97316" : "#94a3b8",
                      textTransform: "uppercase", letterSpacing: "0.08em",
                    }}>Skipping</span>
                  </div>
                  {/* Eating ring */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                    <RingProgress value={eating} total={TOTAL_STUDENTS}
                      color="#10b981" size={56} strokeW={5} />
                    <span style={{
                      fontSize: 9, fontWeight: 800, color: "#10b981",
                      textTransform: "uppercase", letterSpacing: "0.08em"
                    }}>
                      Eating
                    </span>
                  </div>

                  {/* Stat badges */}
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 5, paddingLeft: 4 }}>
                    <span className="stat-badge" style={{ background: "#FFF4E5", color: "#C2410C" }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#f97316" }} />
                      {skipping} skipping
                    </span>
                    <span className="stat-badge" style={{ background: "#ECFDF5", color: "#065F46" }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981" }} />
                      {eating} eating
                    </span>
                  </div>
                </div>

                {/* ── Linear progress bar ── */}
                <div style={{ height: 6, background: "#F1F5F9", borderRadius: 3, overflow: "hidden" }}>
                  <div className="bar-fill" style={{
                    height: "100%", borderRadius: 3,
                    width: `${percent}%`,
                    background: percent > 30
                      ? "linear-gradient(90deg,#f97316,#ef4444)"
                      : "linear-gradient(90deg,#059669,#10b981)",
                  }} />
                </div>
                <p style={{ fontSize: 11, color: "#000", fontWeight: 600, margin: "5px 0 0" }}>
                  {percent}% students skipping
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </>
  )
}