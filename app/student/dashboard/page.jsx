import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import Link from "next/link"

/* ─── helpers ────────────────────────────────────────────────────── */
function getMealStatus() {
  // IST offset: +5:30 → 330 minutes
  const now = new Date()
  const istOffset = 330 * 60 * 1000
  const ist = new Date(now.getTime() + istOffset)
  const h = ist.getUTCHours()
  const m = ist.getUTCMinutes()
  const total = h * 60 + m

  if (total >= 7 * 60 && total < 9 * 60 + 30) {
    const minsLeft = 9 * 60 + 30 - total
    return { meal: "Breakfast", status: "open", minsLeft }
  }
  if (total >= 12 * 60 && total < 14 * 60 + 30) {
    const minsLeft = 14 * 60 + 30 - total
    return { meal: "Lunch", status: "open", minsLeft }
  }
  if (total >= 19 * 60 && total < 21 * 60 + 30) {
    const minsLeft = 21 * 60 + 30 - total
    return { meal: "Dinner", status: "open", minsLeft }
  }
  // figure out next meal
  if (total < 7 * 60) return { meal: "Breakfast", status: "upcoming", minsLeft: 7 * 60 - total }
  if (total < 12 * 60) return { meal: "Lunch", status: "upcoming", minsLeft: 12 * 60 - total }
  if (total < 19 * 60) return { meal: "Dinner", status: "upcoming", minsLeft: 19 * 60 - total }
  return { meal: "Breakfast", status: "upcoming", minsLeft: (24 * 60 - total) + 7 * 60 }
}

/* ─── page ───────────────────────────────────────────────────────── */
export default async function StudentDashboard() {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== "student") redirect("/login")

  const firstName = session.user.name?.split(" ")[0] ?? "Student"
  const mealInfo = getMealStatus()
  const minsLeft = mealInfo.minsLeft
  const hoursLeft = Math.floor(minsLeft / 60)
  const minsRemainder = minsLeft % 60
  const timeDisplay =
    hoursLeft > 0
      ? `${hoursLeft}h ${minsRemainder}m`
      : `${minsRemainder} min`

  return (
    <>
      <style>{`
        /* ── Card lift on hover ── */
        .dash-card {
          transition: transform 0.3s cubic-bezier(.34,1.56,.64,1), box-shadow 0.3s ease;
        }
        .dash-card:hover {
          transform: translateY(-6px) scale(1.015);
        }
        .dash-card:active {
          transform: scale(0.96) rotate(1deg);
        }

        /* ── Gradient backgrounds per card variant ── */
        .card-menu {
          background: linear-gradient(135deg, #059669 0%, #065f46 100%);
        }
        .card-issue {
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
        }
        .card-skip {
          background: linear-gradient(135deg, #2563eb 0%, #1e3a8a 100%);
        }
        .card-myissues {
          background: linear-gradient(135deg, #d97706 0%, #92400e 100%);
        }
        .card-health {
          background: linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%);
        }
        .card-guidelines {
          background: linear-gradient(135deg, #0891b2 0%, #164e63 100%);
        }

        /* ── Glassmorphism header ── */
        .glass-hero {
          background: linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%);
          position: relative;
          overflow: hidden;
        }
        .glass-hero::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 220px; height: 220px;
          background: rgba(110,231,183,0.25);
          border-radius: 50%;
          filter: blur(40px);
        }
        .glass-hero::after {
          content: '';
          position: absolute;
          bottom: -40px; left: -30px;
          width: 160px; height: 160px;
          background: rgba(52,211,153,0.15);
          border-radius: 50%;
          filter: blur(30px);
        }

        /* ── Meal badge pulse ── */
        @keyframes meal-pulse {
          0%,100% { opacity:1; }
          50% { opacity:0.6; }
        }
        .meal-dot { animation: meal-pulse 2s ease-in-out infinite; }

        /* ── Progress ring ── */
        .progress-ring-circle {
          transition: stroke-dashoffset 1s ease-in-out;
        }

        /* ── Section label ── */
        .section-label {
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #6b7280;
        }

        /* ── NEXT arrow ── */
        .next-arrow {
          transition: transform 0.3s ease;
        }
        .dash-card:hover .next-arrow {
          transform: translateX(5px);
          opacity: 1;
        }

        /* ── Icon container ── */
        .card-icon-wrap {
          transition: transform 0.4s cubic-bezier(.34,1.56,.64,1);
        }
        .dash-card:hover .card-icon-wrap {
          transform: scale(1.15) rotate(8deg);
        }
      `}</style>

      <div className="min-h-screen pb-10">

        {/* ═══ HERO HEADER ═══════════════════════════════════════════ */}
        <div className="glass-hero rounded-[2.5rem] p-8 text-white mb-7 shadow-2xl shadow-emerald-900/30">
          <div className="relative z-10">
            {/* Portal tag */}
            <span style={{ fontSize: '9px', fontWeight: 900, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#6ee7b7', opacity: 0.9 }}>
              ✦ STUDENT PORTAL
            </span>

            {/* Greeting */}
            <h1 className="text-4xl font-black mt-2 tracking-tight text-white" style={{ lineHeight: 1.1 }}>
              Hello, {firstName}! <span style={{ display: 'inline-block' }}>👋</span>
            </h1>
            <p className="text-emerald-100/80 text-sm mt-1 font-medium">
              Ready for a healthy meal today?
            </p>

            {/* ── Live Meal Status Tag ── */}
            <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.2)',
              }}>
              <span className="meal-dot w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: mealInfo.status === 'open' ? '#34d399' : '#fbbf24' }} />
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#fff', letterSpacing: '0.01em' }}>
                {mealInfo.status === 'open'
                  ? `Current Meal: ${mealInfo.meal} · Closing in ${timeDisplay}`
                  : `Next Meal: ${mealInfo.meal} · Opens in ${timeDisplay}`}
              </span>
            </div>
          </div>
        </div>

        {/* ═══ STATS ROW ═════════════════════════════════════════════ */}
        <div className="grid grid-cols-2 gap-3 mb-7">
          {/* Attendance progress ring */}
          <div className="rounded-[1.75rem] p-5 flex items-center gap-4"
            style={{ background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid #f0fdf4' }}>
            <svg width="56" height="56" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="22" fill="none" stroke="#d1fae5" strokeWidth="5" />
              <circle
                cx="28" cy="28" r="22"
                fill="none"
                stroke="#059669"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 22}`}
                strokeDashoffset={`${2 * Math.PI * 22 * (1 - 0.78)}`}
                transform="rotate(-90 28 28)"
                className="progress-ring-circle"
              />
              <text x="28" y="32" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">78%</text>
            </svg>
            <div>
              <p className="font-black text-gray-800 text-sm">Attendance</p>
              <p className="text-xs text-gray-400 font-medium mt-0.5">This Month</p>
            </div>
          </div>

          {/* Meals this week */}
          <div className="rounded-[1.75rem] p-5 flex items-center gap-4"
            style={{ background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid #eff6ff' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #34d399, #059669)' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                <line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" />
              </svg>
            </div>
            <div>
              <p className="font-black text-gray-800 text-sm">14 Meals</p>
              <p className="text-xs text-gray-400 font-medium mt-0.5">This Week</p>
            </div>
          </div>
        </div>

        {/* ═══ QUICK ACTIONS LABEL ═══════════════════════════════════ */}
        <div className="flex items-center gap-4 mb-4">
          <span className="section-label">Quick Actions</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, #d1fae5, transparent)' }} />
        </div>

        {/* ═══ BENTO GRID ════════════════════════════════════════════ */}
        {/*
          Layout (2-col grid):
          Row 1: [Today's Menu — wide/tall] [Report Issue]
          Row 2: [Today's Menu ctd] [Skip Meal]
          Row 3: [My Issues] [Health AI]
          Row 4: [Guidelines — full width]
        */}
        <div className="grid grid-cols-2 gap-3" style={{ gridTemplateRows: 'auto' }}>

          {/* ── Today's Menu (spans 2 rows) ── */}
          <Link href="/student/menu"
            className="dash-card card-menu rounded-[2rem] p-6 flex flex-col justify-between relative overflow-hidden"
            style={{ gridRow: 'span 2', minHeight: '280px', boxShadow: '0 8px 32px rgba(5,150,105,0.35)' }}>
            {/* Decorative background blob */}
            <div style={{ position:'absolute', top:'-30px', right:'-30px', width:'120px', height:'120px', background:'rgba(255,255,255,0.1)', borderRadius:'50%', filter:'blur(20px)' }} />
            <div className="relative z-10 flex justify-between items-start">
              <div className="card-icon-wrap w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="next-arrow text-white/50 text-xs font-black opacity-70">OPEN →</span>
            </div>
            <div className="relative z-10 mt-auto">
              <span style={{ fontSize:'9px', fontWeight:900, letterSpacing:'0.25em', color:'rgba(255,255,255,0.6)', textTransform:'uppercase' }}>Today's Special</span>
              <p className="text-xl font-black text-white mt-1 tracking-tight">Weekly Menu</p>
              <p className="text-sm text-white/70 mt-1 font-medium leading-snug">Check what's being served. Plan your meals ahead.</p>
              {/* Mini meal chips */}
              <div className="flex gap-2 mt-4">
                {['Breakfast', 'Lunch', 'Dinner'].map(m => (
                  <span key={m} className="text-[9px] font-bold px-2 py-1 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', letterSpacing: '0.05em' }}>
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </Link>

          {/* ── Report Issue ── */}
          <Link href="/student/issues"
            className="dash-card card-issue rounded-[2rem] p-5 flex flex-col justify-between relative overflow-hidden"
            style={{ minHeight: '130px', boxShadow: '0 8px 32px rgba(220,38,38,0.30)' }}>
            <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'80px', height:'80px', background:'rgba(255,255,255,0.1)', borderRadius:'50%', filter:'blur(15px)' }} />
            <div className="relative z-10 flex justify-between items-start">
              <div className="card-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <span className="next-arrow text-white/50 text-xs font-black opacity-70">→</span>
            </div>
            <div className="relative z-10 mt-3">
              <p className="font-black text-white text-base tracking-tight">Report Issue</p>
              <p className="text-[11px] text-white/65 mt-0.5 font-medium leading-snug">Food quality · Hygiene · Service</p>
            </div>
          </Link>

          {/* ── Skip Meal ── */}
          <Link href="/student/skip-meal"
            className="dash-card card-skip rounded-[2rem] p-5 flex flex-col justify-between relative overflow-hidden"
            style={{ minHeight: '130px', boxShadow: '0 8px 32px rgba(37,99,235,0.30)' }}>
            <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'80px', height:'80px', background:'rgba(255,255,255,0.1)', borderRadius:'50%', filter:'blur(15px)' }} />
            <div className="relative z-10 flex justify-between items-start">
              <div className="card-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="next-arrow text-white/50 text-xs font-black opacity-70">→</span>
            </div>
            <div className="relative z-10 mt-3">
              <p className="font-black text-white text-base tracking-tight">Skip Meal</p>
              <p className="text-[11px] text-white/65 mt-0.5 font-medium leading-snug">Away today? Let the mess know.</p>
            </div>
          </Link>

          {/* ── My Issues ── */}
          <Link href="/student/my-issues"
            className="dash-card card-myissues rounded-[2rem] p-5 flex flex-col justify-between relative overflow-hidden"
            style={{ minHeight: '130px', boxShadow: '0 8px 32px rgba(217,119,6,0.28)' }}>
            <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'80px', height:'80px', background:'rgba(255,255,255,0.1)', borderRadius:'50%', filter:'blur(15px)' }} />
            <div className="relative z-10 flex justify-between items-start">
              <div className="card-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <span className="next-arrow text-white/50 text-xs font-black opacity-70">→</span>
            </div>
            <div className="relative z-10 mt-3">
              <p className="font-black text-white text-base tracking-tight">My Issues</p>
              <p className="text-[11px] text-white/65 mt-0.5 font-medium leading-snug">Track your complaint status</p>
            </div>
          </Link>

          {/* ── Health AI ── */}
          <Link href="/health-analyzer"
            className="dash-card card-health rounded-[2rem] p-5 flex flex-col justify-between relative overflow-hidden"
            style={{ minHeight: '130px', boxShadow: '0 8px 32px rgba(124,58,237,0.30)' }}>
            <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'80px', height:'80px', background:'rgba(255,255,255,0.1)', borderRadius:'50%', filter:'blur(15px)' }} />
            {/* Premium badge */}
            <div style={{ position:'absolute', top:'12px', right:'12px', background:'rgba(255,255,255,0.25)', backdropFilter:'blur(6px)', padding:'2px 8px', borderRadius:'999px', fontSize:'8px', fontWeight:900, color:'#fff', letterSpacing:'0.15em' }}>
              AI ✦
            </div>
            <div className="relative z-10 flex justify-between items-start">
              <div className="card-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
            </div>
            <div className="relative z-10 mt-3">
              <p className="font-black text-white text-base tracking-tight">Health AI</p>
              <p className="text-[11px] text-white/65 mt-0.5 font-medium leading-snug">AI nutrition & meal planner</p>
            </div>
          </Link>

          {/* ── Guidelines (full-width) ── */}
          <Link href="/student/guidelines"
            className="dash-card card-guidelines rounded-[2rem] p-5 flex items-center gap-5 relative overflow-hidden col-span-2"
            style={{ boxShadow: '0 8px 32px rgba(8,145,178,0.25)' }}>
            <div style={{ position:'absolute', right:'-30px', top:'50%', transform:'translateY(-50%)', width:'100px', height:'100px', background:'rgba(255,255,255,0.08)', borderRadius:'50%', filter:'blur(20px)' }} />
            <div className="card-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className="flex-1 relative z-10">
              <p className="font-black text-white text-base tracking-tight">Mess Guidelines</p>
              <p className="text-[11px] text-white/65 mt-0.5 font-medium">Rules, etiquette & community standards</p>
            </div>
            <span className="next-arrow text-white/50 text-sm font-black relative z-10">→</span>
          </Link>

        </div>

        {/* ═══ FOOTER STATUS ═════════════════════════════════════════ */}
        <div className="mt-7 px-5 py-4 rounded-[1.5rem] flex items-center justify-between"
          style={{ background: '#fff', boxShadow: '0 2px 16px rgba(0,0,0,0.05)', border: '1px solid #f3f4f6' }}>
          <div className="flex items-center gap-2.5">
            <span className="meal-dot w-2 h-2 rounded-full"
              style={{ background: mealInfo.status === 'open' ? '#10b981' : '#f59e0b' }} />
            <p style={{ fontSize: '10px', fontWeight: 900, color: '#6b7280', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Mess {mealInfo.status === 'open' ? 'Open' : 'Closed'}
            </p>
          </div>
          <p style={{ fontSize: '10px', fontWeight: 700, color: '#d1d5db', letterSpacing: '0.15em', textTransform: 'uppercase' }}>v2.0.26</p>
        </div>

      </div>
    </>
  )
}