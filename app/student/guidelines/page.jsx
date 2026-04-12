// Static page — shows mess rules
// No API needed, just display content

/* ─── SVG icon components ───────────────────────────────────────── */
function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="#10392E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  )
}
function BroomIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="#10392E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 2L9 12M9 12L5 22l10-4M9 12l-3-3"/>
    </svg>
  )
}
function BanIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="#10392E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
    </svg>
  )
}
function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="#10392E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  )
}
function MegaphoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="#10392E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4M6 12H2M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
    </svg>
  )
}

/* ─── Checkmark bullet ───────────────────────────────────────────── */
function Check() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="#10B981" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, marginTop: 2 }}>
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}

/* ─── Cross bullet (prohibited) ─────────────────────────────────── */
function Cross() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, marginTop: 2 }}>
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  )
}

/* ─── Section header ─────────────────────────────────────────────── */
function SectionHeader({ icon, title, bg = "#ECFDF5" }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
      <div style={{
        width:40, height:40, borderRadius:"50%",
        background: bg,
        display:"flex", alignItems:"center", justifyContent:"center",
        flexShrink:0,
      }}>
        {icon}
      </div>
      <h2 style={{ fontWeight:800, color:"#10392E", fontSize:16, margin:0 }}>
        {title}
      </h2>
    </div>
  )
}

/* ─── Card wrapper ───────────────────────────────────────────────── */
function Card({ children, style = {} }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: 20,
      padding: "20px 20px",
      boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
      border: "1px solid #F3F4F6",
      ...style,
    }}>
      {children}
    </div>
  )
}

/* ─── Generic bullet list (checkmarks or cross) ─────────────────── */
function BulletList({ points, bullet = "check" }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
      {points.map((point, i) => (
        <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
          {bullet === "cross" ? <Cross /> : <Check />}
          <span style={{ fontSize:14, color:"#374151", fontWeight:500, lineHeight:1.6 }}>
            {point}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ─── Meal timings table ─────────────────────────────────────────── */
const MEAL_TIMINGS = [
  { meal:"Breakfast", open:"7:00 AM",  close:"9:00 AM",  icon:"☀️" },
  { meal:"Lunch",     open:"12:00 PM", close:"2:00 PM",  icon:"🌤️" },
  { meal:"Dinner",    open:"7:00 PM",  close:"9:00 PM",  icon:"🌙" },
]

/* ─── Page ───────────────────────────────────────────────────────── */
export default function GuidelinesPage() {
  return (
    <div style={{ maxWidth:520, margin:"0 auto" }}>

      {/* ── Page header ── */}
      <div style={{ marginBottom:26 }}>
        <h1 style={{ fontSize:24, fontWeight:800, color:"#111827", margin:0 }}>
          Community Guidelines
        </h1>
        <p style={{ fontSize:14, color:"#6b7280", marginTop:4, fontWeight:500 }}>
          Please follow these rules for a better mess experience.
        </p>
      </div>

      {/* ════════════════════════════════════════════════════════
          ROW 1 — Bento grid: Meal Timings + Hygiene side by side
          On mobile they stack; on sm+ they sit side-by-side.
          ════════════════════════════════════════════════════════ */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:14, marginBottom:14 }}>

        {/* ── Meal Timings card ── */}
        <Card>
          <SectionHeader icon={<ClockIcon />} title="Meal Timings" />

          {/* Table-style rows */}
          <div>
            {MEAL_TIMINGS.map(({ meal, open, close, icon }, i) => (
              <div key={meal}>
                <div style={{
                  display:"flex", alignItems:"center",
                  justifyContent:"space-between",
                  padding:"10px 0",
                }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontSize:16 }}>{icon}</span>
                    <span style={{ fontWeight:700, color:"#111827", fontSize:14 }}>{meal}</span>
                  </div>
                  <span style={{ fontSize:13, color:"#6b7280", fontWeight:600 }}>
                    {open} – {close}
                  </span>
                </div>
                {i < MEAL_TIMINGS.length - 1 && (
                  <div style={{ height:1, background:"#F3F4F6" }} />
                )}
              </div>
            ))}
          </div>

          {/* Entry note */}
          <div style={{
            marginTop:14, padding:"10px 14px",
            background:"#FFF4E5", borderRadius:12,
            display:"flex", alignItems:"center", gap:8,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="#B45309" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span style={{ fontSize:12, color:"#B45309", fontWeight:600 }}>
              Entry not allowed after closing time
            </span>
          </div>
        </Card>

        {/* ── Hygiene card ── */}
        <Card>
          <SectionHeader icon={<BroomIcon />} title="Hygiene & Cleanliness" />
          <BulletList points={[
            "Wash hands before and after meals",
            "Do not waste food — take only what you eat",
            "Return plates and utensils to the designated area",
            "Keep your table clean after eating",
          ]} />
        </Card>

      </div>

      {/* ════════════════════════════════════════════════════════
          ROW 2 — Prohibited Actions (full-width, red accent)
          ════════════════════════════════════════════════════════ */}
      <Card style={{ marginBottom:14, borderLeft:"4px solid #FCA5A5" }}>
        <SectionHeader
          icon={<BanIcon />}
          title="Prohibited Actions"
          bg="#FEF2F2"
        />
        <BulletList bullet="cross" points={[
          "No outside food allowed in the mess hall",
          "No loud music or disturbance during meals",
          "No carrying utensils or plates outside",
          "No littering in or around the mess",
        ]} />
      </Card>

      {/* ════════════════════════════════════════════════════════
          ROW 3 — Skip Meal + Complaint Policy side by side
          ════════════════════════════════════════════════════════ */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:14 }}>

        {/* ── Skip Meal Policy ── */}
        <Card>
          <SectionHeader icon={<PhoneIcon />} title="Skip Meal Policy" />
          <BulletList points={[
            "Inform at least 3 hours before meal time",
            "Use the Skip Meal feature on this app",
            "Once marked, cannot be changed after cutoff",
            "Helps reduce daily food wastage",
          ]} />
        </Card>

        {/* ── Complaint Policy ── */}
        <Card>
          <SectionHeader icon={<MegaphoneIcon />} title="Complaint Policy" />
          <BulletList points={[
            "Raise issues through the app only",
            "Describe the problem clearly and honestly",
            "Complaints reviewed within 24 hours",
            "Repeated false complaints may lead to action",
          ]} />
        </Card>

      </div>

    </div>
  )
}