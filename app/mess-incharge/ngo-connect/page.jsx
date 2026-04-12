"use client"
import { useState } from "react";
import { toast } from "react-hot-toast";

const SHELTER_DB = [
  // --- BIHTA LOCAL ---
  { id:1, name:"Bihta Railway Station Rain Basera", location:"Bihta", area:"Station Road", phone:"0612-2212341", type:"Night Shelter", distance:"3.5km", accepts:["Dinner","Fresh Meals"], desc:"Best for late-night surplus food." },
  { id:2, name:"Maa Santoshi Community Kitchen",    location:"Bihta", area:"Near IIT Patna Gate", phone:"9123456789", type:"NGO Kitchen", distance:"1.5km", accepts:["All Surplus"], desc:"Feeds local daily wage laborers." },
  { id:3, name:"Bihta Block Resource Center",       location:"Bihta", area:"Block Office Road", phone:"0612-2345678", type:"Govt Shelter", distance:"4.5km", accepts:["Lunch","Grains"], desc:"Temporary shelter for migrant workers." },
  { id:4, name:"Shanti Bal Vidya Mandir (Orphanage)", location:"Bihta", area:"Bihta-Sarmera Rd", phone:"9835011223", type:"Orphanage", distance:"6km", accepts:["Cooked Meals"], desc:"Small school & home for local kids." },
  // --- DANAPUR ---
  { id:5, name:"Anath Sewa Ashram",                location:"Patna", area:"Danapur Cantt", phone:"9431067890", type:"Orphanage", distance:"18km", accepts:["Large Quantities"], desc:"Very reliable, can take food for 50+ people." },
  { id:6, name:"Senior Citizens Welfare Home",      location:"Patna", area:"Saguna More", phone:"8877665544", type:"Old Age Home", distance:"20km", accepts:["Soft Cooked Food"], desc:"Prefers healthy, less spicy food." },
  // --- PATNA ---
  { id:7, name:"Kishori Child Welfare",             location:"Patna", area:"Phulwari Sharif", phone:"7766554433", type:"Orphanage", distance:"22km", accepts:["All Types"], desc:"Large facility for abandoned children." },
  { id:8, name:"Patna City Rain Basera",            location:"Patna", area:"Near Patna Jn", phone:"0612-2200001", type:"Night Shelter", distance:"32km", accepts:["Late Night Dinner"], desc:"Huge capacity (100+ people)." },
  { id:9, name:"Mother Teresa's Missionaries of Charity", location:"Patna", area:"Padri Ki Haveli", phone:"0612-2631523", type:"Shelter/NGO", distance:"35km", accepts:["Grains","Prepared Food"], desc:"Very strict timings (Call before 5 PM)." },
  { id:10, name:"Goonj Patna Hub",                  location:"Patna", area:"Patliputra Colony", phone:"011-26972085", type:"NGO", distance:"28km", accepts:["Raw Materials","Packaged"], desc:"Best for donating extra raw ration/grains." },
]

/* ── Type → icon SVG & colour ── */
const TYPE_META = {
  "Night Shelter": { icon: "🏠", accent:"#6366f1", bg:"#EEF2FF" },
  "NGO Kitchen":   { icon: "🍲", accent:"#10b981", bg:"#ECFDF5" },
  "Govt Shelter":  { icon: "🏛️", accent:"#3b82f6", bg:"#EFF6FF" },
  "Orphanage":     { icon: "👶", accent:"#f59e0b", bg:"#FFFBEB" },
  "Old Age Home":  { icon: "🧓", accent:"#8b5cf6", bg:"#F5F3FF" },
  "Shelter/NGO":   { icon: "🙏", accent:"#059669", bg:"#F0FDF4" },
  "NGO":           { icon: "🤝", accent:"#0ea5e9", bg:"#F0F9FF" },
}

/* ── Accept tag colours ── */
function acceptStyle(tag) {
  const t = tag.toLowerCase()
  if (t.includes("fresh") || t.includes("cooked") || t.includes("dinner") || t.includes("lunch"))
    return { bg:"#EFF6FF", color:"#1D4ED8" }
  if (t.includes("surplus") || t.includes("all") || t.includes("large"))
    return { bg:"#FFF7ED", color:"#C2410C" }
  if (t.includes("grain") || t.includes("raw") || t.includes("packaged"))
    return { bg:"#F5F3FF", color:"#6D28D9" }
  return { bg:"#F1F5F9", color:"#475569" }
}

export default function NgoConnect() {
  const [city,    setCity]    = useState("Bihta")
  const [results, setResults] = useState(SHELTER_DB.filter(s => s.location === "Bihta"))
  const [callModal, setCallModal] = useState(null) // { name, phone }

  const handleFilter = (loc) => {
    setCity(loc)
    setResults(SHELTER_DB.filter(s => s.location === loc))
    toast.success(`Showing results for ${loc}`)
  }

  return (
    <>
      <style>{`
        @keyframes bannerShimmer { 0%{transform:translateX(-100%) skewX(-15deg)} 100%{transform:translateX(300%) skewX(-15deg)} }
        @keyframes pulseDot { 0%,100%{box-shadow:0 0 0 0 rgba(110,231,183,0.7)} 70%{box-shadow:0 0 0 8px rgba(110,231,183,0)} }
        @keyframes fadeIn { from{opacity:0;transform:scale(0.95)} to{opacity:1;transform:scale(1)} }
        .pulse-dot { animation: pulseDot 2s ease-out infinite; }

        /* ── NGO card ── */
        .ngo-card {
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(229,231,235,0.9);
          transition: transform 0.28s ease, box-shadow 0.28s ease;
          position: relative;
        }
        .ngo-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(5,150,105,0.14), 0 4px 16px rgba(0,0,0,0.08) !important;
        }

        /* ── Call gradient button ── */
        .call-btn {
          flex:1; display:inline-flex; align-items:center; justify-content:center; gap:7px;
          padding:11px 0; border-radius:14px; border:none; cursor:pointer;
          background: linear-gradient(135deg,#059669,#0d9488);
          color:#fff; font-size:13px; font-weight:800;
          box-shadow: 0 4px 14px rgba(5,150,105,0.35);
          transition: transform 0.18s, box-shadow 0.18s;
        }
        .call-btn:hover  { transform:scale(1.03); box-shadow:0 6px 20px rgba(5,150,105,0.45); }
        .call-btn:active { transform:scale(0.97); }

        /* ── Map pin button ── */
        .pin-btn {
          width:44px; height:44px; border-radius:14px; border:1.5px solid #E5E7EB;
          background:#fff; cursor:pointer; display:flex; align-items:center; justify-content:center;
          font-size:18px; transition: background 0.18s, transform 0.18s;
        }
        .pin-btn:hover  { background:#ECFDF5; border-color:#059669; }
        .pin-btn:active { transform:scale(0.92); }

        /* ── Location filter pills ── */
        .loc-pill {
          padding: 8px 20px; border-radius:999px; font-size:12px; font-weight:800;
          cursor:pointer; transition:all 0.22s ease; border:1.5px solid transparent;
          letter-spacing:0.04em; text-transform:uppercase;
        }
        .loc-pill.active   { background:#064e3b; color:#fff; box-shadow:0 4px 14px rgba(6,78,59,0.30); }
        .loc-pill.inactive { background:#fff; color:#374151; border-color:#E5E7EB; }
        .loc-pill.inactive:hover { border-color:#059669; color:#059669; }

        /* ── Modal backdrop ── */
        .modal-backdrop {
          position:fixed; inset:0; background:rgba(0,0,0,0.50); backdrop-filter:blur(4px);
          z-index:200; display:flex; align-items:center; justify-content:center; padding:24px;
        }
        .modal-box {
          background:#fff; border-radius:24px; padding:28px 24px;
          width:100%; max-width:340px;
          box-shadow:0 24px 60px rgba(0,0,0,0.24);
          animation: fadeIn 0.22s ease;
        }
      `}</style>

      <div style={{ maxWidth:540, margin:"0 auto" }}>

        {/* ═══ BANNER ══════════════════════════════════════════════ */}
        <div style={{
          position:"relative", overflow:"hidden",
          background:"linear-gradient(135deg, #022c22 0%, #064e3b 45%, #065f46 100%)",
          borderRadius:28, padding:"24px 24px 22px", marginBottom:22,
          boxShadow:"0 20px 56px rgba(2,44,34,0.55)",
        }}>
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
            <h1 style={{ fontSize:26, fontWeight:900, color:"#f8fafc", margin:0, letterSpacing:"-0.01em" }}>Local Connect 🤝</h1>
            <p style={{ color:"rgba(167,243,208,0.70)", fontSize:13, fontWeight:500, margin:"4px 0 0" }}>Directly donate surplus food to shelters near campus</p>
          </div>
        </div>

        {/* ═══ LOCATION FILTER ═════════════════════════════════════ */}
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:18 }}>
          {["Bihta","Patna"].map(loc => (
            <button key={loc} className={`loc-pill ${city === loc ? "active" : "inactive"}`}
              onClick={() => handleFilter(loc)}>
              {city === loc ? "📍 " : ""}{loc}
            </button>
          ))}
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:5,
            background:"#ECFDF5", border:"1px solid #A7F3D0", borderRadius:999,
            padding:"5px 12px", fontSize:11, fontWeight:800, color:"#065F46" }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            {results.length} found
          </div>
        </div>

        {/* ═══ CARDS ═══════════════════════════════════════════════ */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {results.length > 0 ? results.map(home => {
            const meta = TYPE_META[home.type] ?? { icon:"🏢", accent:"#6B7280", bg:"#F1F5F9" }
            return (
              <div key={home.id} className="ngo-card"
                style={{ borderRadius:22, padding:"18px 18px 16px", boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>

                {/* Top row: org-type avatar + title + distance badge */}
                <div style={{ display:"flex", alignItems:"flex-start", gap:12, marginBottom:10 }}>
                  {/* Circular avatar */}
                  <div style={{ width:44, height:44, borderRadius:"50%", flexShrink:0,
                    background:meta.bg, fontSize:20, display:"flex", alignItems:"center",
                    justifyContent:"center", border:`1.5px solid ${meta.accent}30` }}>
                    {meta.icon}
                  </div>

                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:6 }}>
                      <h3 style={{ fontWeight:900, color:"#000", fontSize:14, margin:0, lineHeight:1.3 }}>{home.name}</h3>
                      {/* Distance GPS badge */}
                      <div style={{ flexShrink:0, display:"flex", alignItems:"center", gap:4,
                        background:"#F0FDF4", border:"1px solid #A7F3D0", borderRadius:999,
                        padding:"3px 9px", fontSize:10, fontWeight:800, color:"#065F46" }}>
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="#059669"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                        {home.distance}
                      </div>
                    </div>
                    {/* Type tag + area */}
                    <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:4 }}>
                      <span style={{ background:meta.bg, color:meta.accent, fontSize:9, fontWeight:800,
                        padding:"2px 8px", borderRadius:999, letterSpacing:"0.06em", textTransform:"uppercase" }}>
                        {home.type}
                      </span>
                      <span style={{ fontSize:11, color:"#6B7280", fontWeight:500 }}>{home.area}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p style={{ fontSize:12, color:"#374151", fontWeight:500, margin:"0 0 10px", lineHeight:1.55 }}>
                  {home.desc}
                </p>

                {/* Accepts pills */}
                <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:14 }}>
                  <span style={{ fontSize:10, fontWeight:700, color:"#6B7280" }}>Accepts:</span>
                  {home.accepts.map(tag => {
                    const s = acceptStyle(tag)
                    return (
                      <span key={tag} style={{ background:s.bg, color:s.color,
                        fontSize:10, fontWeight:800, padding:"3px 9px", borderRadius:999 }}>
                        {tag}
                      </span>
                    )
                  })}
                </div>

                {/* Action buttons */}
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <button className="call-btn"
                    onClick={() => setCallModal({ name: home.name, phone: home.phone })}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white"
                      strokeWidth="2.5" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                    Call Now
                  </button>
                  <button className="pin-btn"
                    onClick={() => toast.success("Location shared with driver!")} title="Share location">
                    📍
                  </button>
                </div>
              </div>
            )
          }) : (
            <div style={{ textAlign:"center", padding:"48px 0", color:"#9CA3AF", fontWeight:600, fontSize:13 }}>
              No centres found for this location.
            </div>
          )}
        </div>

        {/* ═══ TRANSPORT TIP ════════════════════════════════════════ */}
        <div style={{
          marginTop:24,
          background:"linear-gradient(135deg,#FFFDE7,#FFF9C4)",
          border:"2px dashed #F59E0B",
          borderRadius:18, padding:"16px 18px",
          display:"flex", gap:14, alignItems:"flex-start",
        }}>
          {/* Truck icon */}
          <div style={{ flexShrink:0, marginTop:2 }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B45309"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="3" width="15" height="13" rx="1"/>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
          </div>
          <div>
            <p style={{ fontSize:10, fontWeight:900, color:"#B45309", letterSpacing:"0.22em",
              textTransform:"uppercase", margin:"0 0 4px", fontStretch:"condensed" }}>
              ⚡ Transport Logistics
            </p>
            <p style={{ fontSize:12, color:"#92400E", fontWeight:600, margin:0, lineHeight:1.6 }}>
              For <strong>Patna</strong> locations, use the college's weekly logistics truck.
              For <strong>Bihta</strong>, use the local e-rickshaw network for immediate delivery.
            </p>
          </div>
        </div>

      </div>

      {/* ═══ CALL MODAL ══════════════════════════════════════════════ */}
      {callModal && (
        <div className="modal-backdrop" onClick={() => setCallModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
              <div style={{ width:48, height:48, borderRadius:16, background:"#ECFDF5",
                display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669"
                  strokeWidth="2.2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
              </div>
              <div>
                <p style={{ fontSize:9, fontWeight:900, color:"#059669", letterSpacing:"0.2em",
                  textTransform:"uppercase", margin:0 }}>Contact Number</p>
                <p style={{ fontWeight:900, color:"#000", fontSize:14, margin:"2px 0 0", lineHeight:1.3 }}>
                  {callModal.name}
                </p>
              </div>
            </div>

            {/* Phone number display */}
            <div style={{
              background:"#F0FDF4", border:"1.5px solid #A7F3D0", borderRadius:14,
              padding:"16px 20px", textAlign:"center", marginBottom:20,
            }}>
              <p style={{ fontSize:9, fontWeight:800, color:"#6B7280", letterSpacing:"0.2em",
                textTransform:"uppercase", margin:"0 0 6px" }}>📞 Phone</p>
              <p style={{ fontSize:26, fontWeight:900, color:"#064e3b", margin:0, letterSpacing:"0.06em" }}>
                {callModal.phone}
              </p>
            </div>

            {/* Buttons */}
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              <a href={`tel:${callModal.phone}`}
                style={{ display:"block", background:"linear-gradient(135deg,#059669,#0d9488)", color:"#fff",
                  borderRadius:14, padding:"13px 0", textAlign:"center", fontWeight:800, fontSize:14,
                  textDecoration:"none", boxShadow:"0 6px 18px rgba(5,150,105,0.35)" }}>
                📞 Call Now
              </a>
              <button onClick={() => setCallModal(null)}
                style={{ background:"transparent", border:"1.5px solid #E5E7EB", borderRadius:14,
                  padding:"11px 0", fontWeight:700, fontSize:13, color:"#374151", cursor:"pointer" }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}