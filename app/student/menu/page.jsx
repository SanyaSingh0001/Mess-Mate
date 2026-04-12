"use client"

import { useEffect, useState } from "react"

const days  = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
const meals = ["Breakfast","Lunch","Dinner"]

/* meal emoji icons for the segmented control */
const mealMeta = {
  Breakfast: { short: "B", label: "Breakfast", icon: "☀️" },
  Lunch:     { short: "L", label: "Lunch",     icon: "🌤️" },
  Dinner:    { short: "D", label: "Dinner",    icon: "🌙" },
}

/* helper — handles both string items and {name,_id} objects */
const getItemName = (item) => {
  if (typeof item === "string") return item
  if (typeof item === "object" && item?.name) return item.name
  return ""
}

/* ─── SVG: covered platter for empty state ──────────────────────── */
function PlatterIcon() {
  return (
    <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* plate shadow */}
      <ellipse cx="45" cy="74" rx="30" ry="5" fill="#E5E7EB" />
      {/* plate body */}
      <ellipse cx="45" cy="68" rx="30" ry="7" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1.5" />
      {/* dome */}
      <path d="M16 54 Q16 28 45 28 Q74 28 74 54 Z" fill="#F9FAFB" stroke="#D1D5DB" strokeWidth="1.5" />
      {/* dome highlight */}
      <path d="M24 48 Q26 38 45 34" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      {/* handle */}
      <circle cx="45" cy="27" r="5" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="1.5" />
      <rect x="43" y="22" width="4" height="6" rx="2" fill="#E5E7EB" />
    </svg>
  )
}

export default function MenuPage() {
  const [selectedDay,  setSelectedDay]  = useState("Monday")
  const [selectedMeal, setSelectedMeal] = useState("Breakfast")
  const [menuData,     setMenuData]     = useState([])
  const [loading,      setLoading]      = useState(true)

  useEffect(() => {
    fetch("/api/menu")
      .then(r => r.json())
      .then(data => { setMenuData(data.menu || []); setLoading(false) })
  }, [])

  const filtered = menuData.find(
    m => m.day === selectedDay && m.mealTime === selectedMeal
  )

  return (
    <>
      <style>{`
        /* ── Day pill scroll ── */
        .day-scroll::-webkit-scrollbar { display: none; }
        .day-scroll { -ms-overflow-style: none; scrollbar-width: none; }

        .day-pill {
          transition: background 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          border-radius: 999px;
          padding: 7px 16px;
          font-size: 13px;
          font-weight: 600;
          background: transparent;
          color: #6b7280;
        }
        .day-pill:hover:not(.day-pill-active) { background: #F3F4F6; color: #374151; }
        .day-pill-active {
          background: #10392E !important;
          color: #fff !important;
          box-shadow: 0 4px 14px rgba(16,57,46,0.35);
        }

        /* ── Segmented control ── */
        .seg-wrap {
          background: #F1F3F5;
          border-radius: 14px;
          padding: 4px;
          display: flex;
          gap: 2px;
          position: relative;
        }
        .seg-btn {
          flex: 1;
          border: none;
          background: transparent;
          border-radius: 10px;
          padding: 9px 4px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          transition: color 0.2s ease;
          color: #9ca3af;
          position: relative;
          z-index: 1;
        }
        .seg-btn-active {
          background: #fff;
          color: #10392E !important;
          box-shadow: 0 2px 12px rgba(0,0,0,0.10);
        }

        /* ── Menu item rows ── */
        .menu-item-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 14px;
          border-radius: 12px;
          transition: background 0.15s;
        }
        .menu-item-row:hover { background: #F9FAFB; }

        /* ── Loading shimmer ── */
        @keyframes shimmer {
          0%   { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
        .shimmer {
          border-radius: 10px;
          height: 18px;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 800px 100%;
          animation: shimmer 1.4s infinite linear;
        }
      `}</style>

      <div style={{ maxWidth: 480, margin: "0 auto" }}>

        {/* ── Page header ──────────────────────────────────── */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#111827", margin: 0 }}>
            Weekly Menu
          </h1>
          <p style={{ fontSize: 14, color: "#6b7280", marginTop: 4, fontWeight: 500 }}>
            See what's being served each meal.
          </p>
        </div>

        {/* ── Day pill row ──────────────────────────────────
            Soft grey row background, invisible-border pills.
            Active: deep forest green pill with shadow.         */}
        <div style={{
          background: "#F1F3F5",
          borderRadius: 18,
          padding: "6px 8px",
          marginBottom: 16,
        }}>
          <div className="day-scroll" style={{ display: "flex", gap: 2, overflowX: "auto" }}>
            {days.map(day => (
              <button
                key={day}
                className={`day-pill${selectedDay === day ? " day-pill-active" : ""}`}
                onClick={() => setSelectedDay(day)}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>

        {/* ── Segmented meal control ───────────────────────
            Grey container, white sliding card on active,
            forest green text when selected.                   */}
        <div className="seg-wrap" style={{ marginBottom: 22 }}>
          {meals.map(meal => (
            <button
              key={meal}
              className={`seg-btn${selectedMeal === meal ? " seg-btn-active" : ""}`}
              onClick={() => setSelectedMeal(meal)}
            >
              <span style={{ fontSize: 15 }}>{mealMeta[meal].icon}</span>
              <span>{mealMeta[meal].label}</span>
            </button>
          ))}
        </div>

        {/* ── Content area ────────────────────────────────── */}
        {loading ? (
          /* Loading shimmer */
          <div style={{
            background: "#fff",
            borderRadius: 20,
            padding: "20px 18px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}>
            {[80, 60, 72, 55].map((w, i) => (
              <div key={i} className="shimmer" style={{ width: `${w}%` }} />
            ))}
          </div>

        ) : filtered && filtered.items?.length > 0 ? (
          /* ── Menu card ─────────────────────────────────── */
          <div style={{
            background: "#fff",
            borderRadius: 20,
            padding: "18px 16px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
          }}>
            {/* Card header */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
              paddingBottom: 12,
              borderBottom: "1px solid #F3F4F6",
            }}>
              <div>
                <p style={{ fontWeight: 800, color: "#111827", fontSize: 15, margin: 0 }}>
                  {selectedDay}
                </p>
                <p style={{ fontSize: 12, color: "#9ca3af", fontWeight: 600, margin: "2px 0 0" }}>
                  {mealMeta[selectedMeal].icon} {selectedMeal}
                </p>
              </div>
              <span style={{
                background: "linear-gradient(135deg, #10392E, #1a5c48)",
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.08em",
                padding: "4px 12px",
                borderRadius: 999,
              }}>
                {filtered.items.length} items
              </span>
            </div>

            {/* Menu items */}
            {filtered.items.map((item, i) => (
              <div key={i} className="menu-item-row">
                {/* Bullet dot */}
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: "linear-gradient(135deg, #10392E, #22c55e)",
                  flexShrink: 0,
                }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: "#374151" }}>
                  {getItemName(item)}
                </span>
              </div>
            ))}
          </div>

        ) : (
          /* ── Empty state ────────────────────────────────── */
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 48,
            paddingBottom: 48,
            gap: 16,
          }}>
            {/* Illustrative platter icon */}
            <div style={{
              background: "#fff",
              borderRadius: "50%",
              width: 110,
              height: 110,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 32px rgba(0,0,0,0.07)",
            }}>
              <PlatterIcon />
            </div>

            {/* Heading */}
            <p style={{
              fontWeight: 700,
              color: "#374151",
              fontSize: 16,
              margin: 0,
              textAlign: "center",
            }}>
              No menu yet
            </p>

            {/* Subtext */}
            <p style={{
              fontSize: 13,
              color: "#9ca3af",
              fontWeight: 500,
              textAlign: "center",
              lineHeight: 1.6,
              maxWidth: 240,
              margin: 0,
            }}>
              No menu added for <strong style={{ color: "#6b7280" }}>{selectedDay} {selectedMeal}</strong> yet.
              Check back later or try another slot.
            </p>
          </div>
        )}

      </div>
    </>
  )
}