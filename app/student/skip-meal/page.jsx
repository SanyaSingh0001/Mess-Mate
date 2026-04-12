"use client"

import { useState, useEffect } from "react"
import toast from "react-hot-toast"

/* ─── Meal schedule ────────────────────────────────────────────────── */
const MEAL_SCHEDULE = {
  Breakfast: { open: "8:00 AM",  close: "10:00 AM", icon: "☀️" },
  Lunch:     { open: "12:30 PM", close: "2:30 PM",  icon: "🌤️" },
  Dinner:    { open: "8:00 PM",  close: "10:00 PM", icon: "🌙" },
}

/* returns which meal slot is currently open based on IST */
const getCurrentMeal = () => {
  const hour = new Date().getHours()
  if (hour >= 5  && hour < 7)  return "Breakfast"
  if (hour >= 9  && hour < 12) return "Lunch"
  if (hour >= 16 && hour < 24) return "Dinner"
  return null
}

/* ─── Page ─────────────────────────────────────────────────────────── */
export default function SkipMealPage() {
  const [currentMeal,   setCurrentMeal]   = useState(null)
  const [alreadySkipped, setAlreadySkipped] = useState(false)
  const [loading,       setLoading]       = useState(false)
  const [skipCount,     setSkipCount]     = useState(0)

  useEffect(() => {
    const meal = getCurrentMeal()
    setCurrentMeal(meal)
    if (meal) {
      fetch("/api/skip-meal")
        .then(r => r.json())
        .then(data => {
          setSkipCount(data.count)
          setAlreadySkipped(data.alreadySkipped)
        })
        .catch(() => toast.error("Failed to load skip data"))
    }
  }, [])

  const handleSkip = async () => {
    setLoading(true)
    try {
      const res  = await fetch("/api/skip-meal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })
      const data = await res.json()
      if (res.ok) {
        setAlreadySkipped(true)
        setSkipCount(prev => prev + 1)
        toast.success(`Marked as skipping ${currentMeal}!`)
      } else {
        toast.error(data.message)
      }
    } catch {
      toast.error("Something went wrong")
    }
    setLoading(false)
  }

  return (
    <>
      <style>{`
        /* ── Active slot glow pulse ── */
        @keyframes slot-glow {
          0%, 100% { box-shadow: 0 8px 32px rgba(61,126,90,0.45), 0 0 0 0 rgba(118,215,196,0.4); }
          50%       { box-shadow: 0 8px 32px rgba(61,126,90,0.55), 0 0 0 8px rgba(118,215,196,0.0); }
        }
        .slot-active {
          animation: slot-glow 2.6s ease-in-out infinite;
        }

        /* ── Lock icon pulse ── */
        @keyframes lock-pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.08); }
        }
        .lock-pulse { animation: lock-pulse 2.4s ease-in-out infinite; }

        /* ── Skip button ── */
        .skip-btn {
          width: 100%;
          background: linear-gradient(135deg, #3D7E5A 0%, #2d5f43 100%);
          color: #fff;
          border: none;
          border-radius: 16px;
          padding: 16px 20px;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 0.02em;
          cursor: pointer;
          box-shadow: 0 6px 24px rgba(61,126,90,0.40), 0 1px 3px rgba(0,0,0,0.12);
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .skip-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(61,126,90,0.50);
        }
        .skip-btn:active:not(:disabled) { transform: scale(0.97); }
        .skip-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        /* ── Spin ── */
        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
      `}</style>

      <div style={{ maxWidth: 480, margin: "0 auto" }}>

        {/* ── Page header ─────────────────────────────────────── */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#111827", margin: 0 }}>
            Skip Meal
          </h1>
          <p style={{ fontSize: 14, color: "#6b7280", marginTop: 5, fontWeight: 500 }}>
            Let the mess know if you won't be eating.
          </p>
        </div>

        {/* ── Meal Slot Bento Grid ────────────────────────────── */}
        <div style={{
          background: "#fff",
          borderRadius: 22,
          padding: "18px 16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
          marginBottom: 20,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}>
          <p style={{ fontSize: 11, fontWeight: 800, color: "#9ca3af", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 4 }}>
            Meal Schedule
          </p>

          {Object.entries(MEAL_SCHEDULE).map(([meal, { open, close, icon }]) => {
            const isActive = currentMeal === meal

            return (
              <div
                key={meal}
                className={isActive ? "slot-active" : ""}
                style={{
                  background:   isActive ? "linear-gradient(135deg, #3D7E5A 0%, #2a6645 100%)" : "#5F9EA0",
                  borderRadius: 16,
                  padding:      "14px 18px",
                  display:      "flex",
                  alignItems:   "center",
                  justifyContent: "space-between",
                  opacity:      isActive ? 1 : 0.82,
                  position:     "relative",
                  overflow:     "hidden",
                }}
              >
                {/* subtle hatching overlay on inactive */}
                {!isActive && (
                  <div style={{
                    position: "absolute", inset: 0, borderRadius: 16,
                    backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 8px)",
                    pointerEvents: "none",
                  }} />
                )}

                {/* Left: icon + title + time */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, position: "relative", zIndex: 1 }}>
                  <span style={{ fontSize: 22 }}>{icon}</span>
                  <div>
                    <p style={{ fontWeight: 800, color: "#fff", fontSize: 15, margin: 0 }}>{meal}</p>
                    <p style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", margin: 0, marginTop: 2 }}>
                      {open} – {close}
                    </p>
                  </div>
                </div>

                {/* Right: badge */}
                {isActive ? (
                  <span style={{
                    background: "rgba(255,255,255,0.22)",
                    backdropFilter: "blur(6px)",
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    padding: "4px 10px",
                    borderRadius: 999,
                    textTransform: "uppercase",
                    position: "relative", zIndex: 1,
                  }}>
                    Open Now
                  </span>
                ) : (
                  <span style={{
                    background: "rgba(0,0,0,0.15)",
                    color: "rgba(255,255,255,0.55)",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    padding: "4px 10px",
                    borderRadius: 999,
                    textTransform: "uppercase",
                    position: "relative", zIndex: 1,
                  }}>
                    Closed
                  </span>
                )}
              </div>
            )
          })}
        </div>

        {/* ── Action area ─────────────────────────────────────── */}
        {currentMeal ? (
          <div style={{
            background: "#fff",
            borderRadius: 22,
            padding: "20px 20px 22px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}>
            {/* Current slot info */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{
                width: 8, height: 8, borderRadius: "50%",
                background: "#3D7E5A",
                boxShadow: "0 0 8px rgba(61,126,90,0.7)",
                animation: "lock-pulse 2.4s ease-in-out infinite",
                flexShrink: 0,
              }} />
              <p style={{ fontSize: 14, fontWeight: 600, color: "#374151", margin: 0 }}>
                Slot open: <strong style={{ color: "#3D7E5A" }}>{currentMeal}</strong>
              </p>
            </div>

            {alreadySkipped ? (
              /* Already-skipped confirmation */
              <div style={{
                background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
                border: "1.5px solid #86efac",
                borderRadius: 14,
                padding: "16px 18px",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: "50%",
                  background: "linear-gradient(135deg, #3D7E5A, #059669)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 4px 12px rgba(61,126,90,0.3)",
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontWeight: 800, color: "#166534", margin: 0, fontSize: 14 }}>
                    Skipping {currentMeal}!
                  </p>
                  <p style={{ fontSize: 12, color: "#4ade80", fontWeight: 600, margin: 0, marginTop: 2 }}>
                    The mess has been notified.
                  </p>
                </div>
              </div>
            ) : (
              /* Skip button */
              <button className="skip-btn" onClick={handleSkip} disabled={loading}>
                {loading ? (
                  <>
                    <svg className="spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
                      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
                      <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
                    </svg>
                    Marking Skip...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
                    </svg>
                    Skip {currentMeal}
                  </>
                )}
              </button>
            )}

            {/* Skip count */}
            <p style={{ textAlign: "center", fontSize: 12, color: "#9ca3af", fontWeight: 600, margin: 0 }}>
              {skipCount} student{skipCount !== 1 ? "s" : ""} skipping {currentMeal} today
            </p>
          </div>
        ) : (
          /* ── No open slot card ─────────────────────────────── */
          <div style={{
            background: "linear-gradient(135deg, #3D7E5A 0%, #2a6645 100%)",
            borderRadius: 22,
            padding: "24px 22px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(61,126,90,0.35)",
          }}>
            {/* subtle texture overlay */}
            <div style={{
              position: "absolute", inset: 0, borderRadius: 22,
              backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 10px)",
              pointerEvents: "none",
            }} />

            {/* Pulsing lock icon top-right */}
            <div className="lock-pulse" style={{
              position: "absolute", top: 18, right: 18,
              width: 38, height: 38, borderRadius: "50%",
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(6px)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>

            <div style={{ position: "relative", zIndex: 1 }}>
              <p style={{ fontWeight: 800, color: "#fff", fontSize: 17, margin: 0 }}>
                No meal slot open right now.
              </p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 6, fontWeight: 500, lineHeight: 1.5, margin: "6px 0 0" }}>
                Next slot opens based on meal schedule above.
              </p>
            </div>
          </div>
        )}

      </div>
    </>
  )
}
