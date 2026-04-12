// Mess incharge can VIEW menu and ADD items
// No delete option (only warden can delete)

"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const days  = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
const meals = ["Breakfast","Lunch","Dinner"]

/* ── Fake nutrition data per meal slot (display only) ── */
const MEAL_META = {
  Breakfast: { cal:420,  allergens:"Dairy, Gluten",  icon:"🌅" },
  Lunch:     { cal:680,  allergens:"Nuts, Dairy",     icon:"☀️"  },
  Dinner:    { cal:590,  allergens:"Gluten, Soy",     icon:"🌙"  },
}

export default function MessMenuPage() {
  const [menuData,     setMenuData]     = useState([])
  const [selectedDay,  setSelectedDay]  = useState("Monday")
  const [selectedMeal, setSelectedMeal] = useState("Breakfast")
  const [newItem,      setNewItem]      = useState("")
  const [loading,      setLoading]      = useState(false)


  const fetchMenu = async () => {
    const res  = await fetch("/api/menu")
    const data = await res.json()
    setMenuData(data.menu || [])
  }

  useEffect(() => { fetchMenu() }, [])

  const getMenu = (day, meal) => menuData.find(m => m.day === day && m.mealTime === meal)
  const currentMenu = getMenu(selectedDay, selectedMeal)

  const handleAddItem = async () => {
    if (!newItem.trim()) { toast.error("Enter an item name"); return }
    setLoading(true)
    const res = await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ day: selectedDay, mealTime: selectedMeal, itemName: newItem.trim() })
    })
    if (res.ok) { toast.success(`${newItem} added!`); setNewItem(""); fetchMenu() }
    else          toast.error("Failed to add")
    setLoading(false)
  }

  return (
    <>
      <style>{`
        /* ── Banner shimmer ── */
        @keyframes bannerShimmer { 0%{transform:translateX(-100%) skewX(-15deg)} 100%{transform:translateX(300%) skewX(-15deg)} }
        @keyframes pulseDot { 0%,100%{box-shadow:0 0 0 0 rgba(110,231,183,0.7)} 70%{box-shadow:0 0 0 8px rgba(110,231,183,0)} }
        .pulse-dot { animation: pulseDot 2s ease-out infinite; }

        /* ── Meal bento card ── */
        .meal-card {
          position: relative;
          transition: transform 0.3s ease-in-out,
                      box-shadow 0.3s ease-in-out,
                      border-color 0.3s ease-in-out;
          cursor: pointer;
        }
        .meal-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 0 0 2px #000,
                      0 16px 40px rgba(5,150,105,0.22),
                      0 4px 16px rgba(0,0,0,0.10) !important;
        }
        .meal-card.selected {
          border-color: #059669 !important;
          box-shadow: 0 4px 20px rgba(5,150,105,0.22) !important;
        }



        /* ── Day pill buttons ── */
        .day-pill {
          padding: 7px 14px; border-radius: 999px;
          font-size: 11px; font-weight: 800; white-space: nowrap;
          letter-spacing: 0.06em; text-transform: uppercase;
          cursor: pointer; border: none;
          transition: all 0.25s ease;
        }
        .day-pill.active   { background:#10392E; color:#fff; box-shadow:0 4px 14px rgba(16,57,46,0.35); }
        .day-pill.inactive { background:#fff; color:#374151; border:1.5px solid #E5E7EB; }
        .day-pill.inactive:hover { border-color:#059669; color:#059669; }

        /* ── Meal segmented control ── */
        .meal-seg-wrap { display:flex; background:#F1F5F9; border-radius:14px; padding:4px; gap:4px; }
        .meal-seg {
          flex:1; padding:8px 0; border-radius:10px; border:none;
          font-size:11px; font-weight:800; letter-spacing:0.08em;
          text-transform:uppercase; cursor:pointer;
          transition: all 0.25s ease;
        }
        .meal-seg.active   { background:#fff; color:#10392E; box-shadow:0 2px 8px rgba(0,0,0,0.12); }
        .meal-seg.inactive { background:transparent; color:#64748b; }
        .meal-seg.inactive:hover { color:#10392E; }

        /* ── Item tag pill ── */
        .item-tag {
          display:inline-flex; align-items:center; gap:5px;
          background:#ECFDF5; color:#065F46;
          font-size:12px; font-weight:700;
          padding:5px 12px; border-radius:999px;
          border:1px solid #A7F3D0;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .item-tag:hover { transform:scale(1.05); box-shadow:0 2px 8px rgba(5,150,105,0.20); }

        /* ── Add bar ── */
        .add-input {
          flex:1; padding:12px 16px; border-radius:12px; border:none;
          outline:none; font-size:14px; font-weight:600; color:#000;
          background:transparent;
        }
        .add-input::placeholder { color:#94a3b8; }
        .add-btn {
          padding:12px 22px; border-radius:12px; border:none;
          background:#111827; color:#fff;
          font-size:13px; font-weight:800; cursor:pointer;
          transition: background 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease;
        }
        .add-btn:hover  { background:#000; box-shadow:0 4px 16px rgba(0,0,0,0.25); }
        .add-btn:active { transform:scale(0.97); }
        .add-btn:disabled { opacity:0.5; cursor:not-allowed; }

        /* ── No-scrollbar ── */
        .no-sb::-webkit-scrollbar { display:none; }
        .no-sb { -ms-overflow-style:none; scrollbar-width:none; }
      `}</style>

      <div style={{ maxWidth:560, margin:"0 auto" }}>

        {/* ═══ BANNER ══════════════════════════════════════════════ */}
        <div style={{
          position:"relative", overflow:"hidden",
          background:"linear-gradient(135deg, #022c22 0%, #064e3b 45%, #065f46 100%)",
          borderRadius:28, padding:"24px 24px 22px", marginBottom:22,
          boxShadow:"0 20px 56px rgba(2,44,34,0.55)",
        }}>
          {/* Grain */}
          <div style={{ position:"absolute", inset:0, backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`, borderRadius:28, pointerEvents:"none", zIndex:0 }}/>
          <div style={{ position:"absolute", top:-50, right:-50, width:180, height:180, borderRadius:"50%", background:"rgba(16,185,129,0.12)", filter:"blur(8px)", zIndex:0 }}/>
          <div style={{ position:"absolute", inset:0, overflow:"hidden", borderRadius:28, pointerEvents:"none", zIndex:1 }}>
            <div style={{ position:"absolute", top:0, left:0, width:"38%", height:"100%", background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.05),transparent)", animation:"bannerShimmer 5s ease-in-out infinite" }}/>
          </div>
          <div style={{ position:"absolute", bottom:0, left:0, right:0, height:1, background:"linear-gradient(to right,transparent,rgba(110,231,183,0.4),transparent)", zIndex:1 }}/>

          <div style={{ position:"relative", zIndex:2 }}>
            <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:10 }}>
              <span className="pulse-dot" style={{ width:7, height:7, borderRadius:"50%", background:"#6ee7b7", flexShrink:0 }}/>
              <span style={{ fontSize:9, fontWeight:900, letterSpacing:"0.32em", textTransform:"uppercase", color:"#6ee7b7" }}>Mess Incharge</span>
            </div>
            <h1 style={{ fontSize:26, fontWeight:900, color:"#f8fafc", margin:0, letterSpacing:"-0.01em" }}>Weekly Menu Overview</h1>
            <p style={{ color:"rgba(167,243,208,0.70)", fontSize:13, fontWeight:500, margin:"4px 0 0" }}>View and add menu items for any slot</p>
          </div>
        </div>

        {/* ═══ DAY SELECTOR ════════════════════════════════════════ */}
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14, overflowX:"auto", paddingBottom:4 }} className="no-sb">
          {days.map(day => (
            <button key={day} className={`day-pill ${selectedDay === day ? "active" : "inactive"}`}
              onClick={() => setSelectedDay(day)}>
              {day.slice(0,3)}
            </button>
          ))}
        </div>

        {/* ═══ MEAL BENTO GRID ══════════════════════════════════════ */}
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
          <p style={{ fontSize:10, fontWeight:900, color:"#000", letterSpacing:"0.25em", textTransform:"uppercase", margin:0 }}>{selectedDay}</p>
          <div style={{ flex:1, height:1, background:"linear-gradient(to right,#d1fae5,transparent)" }}/>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
          {meals.map(meal => {
            const menu = getMenu(selectedDay, meal)
            const cnt  = menu?.items?.length || 0
            const meta = MEAL_META[meal]
            const isSelected = selectedMeal === meal

            return (
              <div
                key={meal}
                className={`meal-card${isSelected ? " selected" : ""}`}
                onClick={() => setSelectedMeal(meal)}

                style={{
                  background:"#fff",
                  border:`1.5px solid ${isSelected ? "#059669" : "#F3F4F6"}`,
                  borderRadius:18,
                  padding:"14px 12px",
                  boxShadow:"0 2px 10px rgba(0,0,0,0.06)",
                }}
              >


                {/* Card content */}
                <div style={{ fontSize:20, marginBottom:6 }}>{meta.icon}</div>
                <p style={{ fontSize:12, fontWeight:900, color:"#000", margin:"0 0 4px", textTransform:"uppercase", letterSpacing:"0.06em" }}>{meal}</p>
                <div style={{ display:"inline-flex", alignItems:"center", gap:4,
                  background: cnt > 0 ? "#ECFDF5" : "#F1F5F9",
                  color: cnt > 0 ? "#065F46" : "#94a3b8",
                  fontSize:10, fontWeight:800, padding:"2px 8px", borderRadius:999 }}>
                  <span style={{ width:5, height:5, borderRadius:"50%", background: cnt > 0 ? "#10b981" : "#D1D5DB", flexShrink:0 }}/>
                  {cnt} item{cnt !== 1 ? "s" : ""}
                </div>
              </div>
            )
          })}
        </div>

        {/* ═══ MEAL SEGMENTED CONTROL ═══════════════════════════════ */}
        <div className="meal-seg-wrap" style={{ marginBottom:16 }}>
          {meals.map(meal => (
            <button key={meal} className={`meal-seg ${selectedMeal === meal ? "active" : "inactive"}`}
              onClick={() => setSelectedMeal(meal)}>
              {meal}
            </button>
          ))}
        </div>

        {/* ═══ SELECTED SLOT ITEMS ═════════════════════════════════ */}
        <div style={{
          background:"#fff", border:"1.5px solid #F3F4F6",
          borderRadius:20, padding:"18px 18px", marginBottom:18,
          boxShadow:"0 2px 12px rgba(0,0,0,0.055)",
        }}>
          {/* Header */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
            <div>
              <p style={{ fontWeight:900, color:"#000000", fontSize:15, margin:0 }}>
                {selectedDay} — {selectedMeal}
              </p>
              <p style={{ fontSize:12, color:"#64748b", margin:"2px 0 0", fontWeight:500 }}>
                {MEAL_META[selectedMeal].icon} {MEAL_META[selectedMeal].cal} kcal · {MEAL_META[selectedMeal].allergens}
              </p>
            </div>
            <span style={{
              background: (currentMenu?.items?.length || 0) > 0 ? "#ECFDF5" : "#F1F5F9",
              color:       (currentMenu?.items?.length || 0) > 0 ? "#065F46" : "#94a3b8",
              fontSize:10, fontWeight:900, padding:"3px 10px", borderRadius:999,
              letterSpacing:"0.1em", textTransform:"uppercase",
            }}>
              {currentMenu?.items?.length || 0} items
            </span>
          </div>

          {/* Item tags */}
          {currentMenu?.items?.length > 0 ? (
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {currentMenu.items.map((item, i) => (
                <span key={item._id || i} className="item-tag">
                  <svg width="8" height="8" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" fill="#10b981"/></svg>
                  {typeof item === "string" ? item : item.name}
                </span>
              ))}
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"24px 0", gap:8 }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
              <p style={{ color:"#94a3b8", fontWeight:600, fontSize:13, margin:0 }}>No items scheduled yet</p>
            </div>
          )}
        </div>

        {/* ═══ ADD ITEM BAR ════════════════════════════════════════ */}
        <div style={{
          display:"flex", gap:8, alignItems:"center",
          background:"#fff",
          border:"1.5px solid #E5E7EB",
          borderRadius:16, padding:"6px 6px 6px 16px",
          boxShadow:"0 -4px 24px rgba(5,150,105,0.08), 0 4px 20px rgba(0,0,0,0.06)",
        }}>
          <input
            className="add-input"
            placeholder="Add item, e.g. Dal Chawal…"
            value={newItem}
            onChange={e => setNewItem(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleAddItem()}
          />
          <button className="add-btn" onClick={handleAddItem} disabled={loading}>
            {loading ? (
              <span style={{ display:"flex", alignItems:"center", gap:6 }}>
                <span style={{ width:12, height:12, borderRadius:"50%", border:"2px solid rgba(255,255,255,0.4)", borderTopColor:"#fff", animation:"spin 0.7s linear infinite", display:"inline-block" }}/>
                Adding
              </span>
            ) : "Add"}
          </button>
        </div>
        <style>{`@keyframes spin { to { transform:rotate(360deg); } }`}</style>

      </div>
    </>
  )
}