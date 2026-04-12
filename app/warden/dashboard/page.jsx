import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import Link from "next/link"
import connectDB from "@/lib/mongodb"
import Issue from "@/models/Issues"
import Menu from "@/models/Menu"

export default async function WardenDashboard() {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== "warden") {
    redirect("/login")
  }

  // ── Fetch live stats for hero row ──────────────────────────────
  let pendingIssues = 0
  let menuItemCount = 0
  try {
    await connectDB()
    pendingIssues = await Issue.countDocuments({ status: "Pending" })
    // Count how many day+meal slots have been configured
    menuItemCount = await Menu.countDocuments({ "items.0": { $exists: true } })
  } catch {
    // silently fail — stats just show "—"
  }

  const firstName = session.user.name?.split(" ")[0] ?? "Warden"

  // ── Card definitions ───────────────────────────────────────────
  const cards = [
    {
      href: "/warden/issues",
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      title: "Student Issues",
      desc: "Review and update complaint status",
      iconColor: "#EF4444",
      iconBg: "#FEF2F2",
      accentColor: "#EF4444",
    },
    {
      href: "/warden/menu",
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: "Manage Menu",
      desc: "Add or remove daily meal items",
      iconColor: "#0D9488",
      iconBg: "#F0FDFA",
      accentColor: "#0D9488",
    },
    {
      href: "/warden/notifications",
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      title: "Notifications",
      desc: "Send announcements to all students",
      iconColor: "#7C3AED",
      iconBg: "#F5F3FF",
      accentColor: "#7C3AED",
    },
    {
      href: "/health-analyzer",
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: "Health Analyzer",
      desc: "AI-powered nutrition from mess meals",
      iconColor: "#DB2777",
      iconBg: "#FDF2F8",
      accentColor: "#DB2777",
      isAI: true,
    },
  ]

  return (
    <div className="min-h-screen pb-10">

      <style>{`
        /* ── Keyframes ── */
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes pulseRing {
          0%   { box-shadow: 0 0 0 0   rgba(16,185,129,0.6); }
          70%  { box-shadow: 0 0 0 12px rgba(16,185,129,0); }
          100% { box-shadow: 0 0 0 0   rgba(16,185,129,0); }
        }
        @keyframes aiGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(245,158,11,0.5), 0 0 12px rgba(245,158,11,0.3); }
          50%       { box-shadow: 0 0 0 4px rgba(245,158,11,0), 0 0 20px rgba(245,158,11,0.5); }
        }

        .anim-fade-in   { animation: fadeIn 0.55s ease both; }
        .anim-fade-up   { animation: fadeSlideUp 0.55s cubic-bezier(.22,.68,0,1.2) both; }
        .anim-float     { animation: floatY 4s ease-in-out infinite; }
        .anim-spin-slow { animation: spinSlow 12s linear infinite; }
        .anim-pulse-ring { animation: pulseRing 2s ease-out infinite; }
        .ai-badge-glow  { animation: aiGlow 2.5s ease-in-out infinite; }

        /* ── White bento cards ── */
        .warden-card {
          transition: transform 0.28s cubic-bezier(.22,.68,0,1.2),
                      box-shadow 0.28s ease,
                      border-color 0.2s ease;
          border-bottom: 3px solid transparent;
        }
        .warden-card:hover {
          transform: translateY(-5px) scale(1.012);
          border-bottom-color: #10B981;
          box-shadow: 0 12px 36px rgba(0,0,0,0.12) !important;
        }
        .warden-card:active {
          transform: scale(0.96) rotate(1deg);
          transition-duration: 0.12s;
        }

        /* ── Icon bounce on card hover ── */
        .warden-card:hover .card-icon {
          transform: scale(1.15) rotate(8deg);
        }
        .card-icon {
          transition: transform 0.35s cubic-bezier(.34,1.56,.64,1);
        }

        /* ── Arrow slide ── */
        .card-arrow {
          transition: transform 0.25s ease, opacity 0.25s ease;
          opacity: 0.4;
        }
        .warden-card:hover .card-arrow {
          transform: translateX(4px);
          opacity: 1;
        }

        /* ── Mess-open pulse ── */
        @keyframes messDot {
          0%,100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.7); }
          70%      { box-shadow: 0 0 0 8px rgba(16,185,129,0); }
        }
        .mess-dot { animation: messDot 2s ease-out infinite; }
      `}</style>

      {/* ═══ HERO BANNER ═══════════════════════════════════════════ */}
      <div
        className="anim-fade-in relative overflow-hidden rounded-[2.5rem] p-8 mb-8 text-white"
        style={{
          background: "linear-gradient(135deg, #10392E 0%, #0d4f3c 50%, #0a6347 100%)",
          boxShadow: "0 20px 60px rgba(16,57,46,0.45)",
        }}
      >
        {/* Decorative elements */}
        <div className="anim-spin-slow absolute -top-16 -right-16 w-52 h-52 rounded-full border-[3px] border-emerald-400/20 border-dashed" />
        <div className="anim-float absolute top-4 right-8 w-20 h-20 rounded-full bg-emerald-400/10 blur-2xl" />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(110,231,183,0.35), transparent)" }} />

        <div className="relative z-10">
          {/* Portal tag */}
          <div className="flex items-center gap-2 mb-3">
            <span className="anim-pulse-ring w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            <span style={{ fontSize: 9, fontWeight: 900, letterSpacing: "0.32em", textTransform: "uppercase", color: "#6ee7b7" }}>
              Warden Portal
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-black tracking-tight">
            Hello, {firstName}! 👋
          </h1>
          <p style={{ color: "rgba(167,243,208,0.80)", fontSize: 14, marginTop: 4, fontWeight: 600 }}>
            Manage your hostel dining seamlessly
          </p>

          {/* ── Quick Stats Row ─────────────────────────────── */}
          <div className="flex gap-3 mt-6 flex-wrap">
            {/* Pending Issues */}
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(8px)",
              padding: "8px 14px", borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#F87171", flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: 16, fontWeight: 900, color: "#fff", margin: 0, lineHeight: 1 }}>
                  {pendingIssues}
                </p>
                <p style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.55)", margin: 0, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Pending Issues
                </p>
              </div>
            </div>

            {/* Menu Items */}
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(8px)",
              padding: "8px 14px", borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: 16, fontWeight: 900, color: "#fff", margin: 0, lineHeight: 1 }}>
                  {menuItemCount > 0 ? menuItemCount : "—"}
                </p>
                <p style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.55)", margin: 0, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Menu Items
                </p>
              </div>
            </div>

            {/* Mess Open */}
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(8px)",
              padding: "8px 14px", borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#86efac", flexShrink: 0, animation: "messDot 2s ease-out infinite" }} />
              <div>
                <p style={{ fontSize: 11, fontWeight: 900, color: "#fff", margin: 0, lineHeight: 1 }}>
                  Open
                </p>
                <p style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.55)", margin: 0, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Mess Status
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ SECTION LABEL ════════════════════════════════════════ */}
      <div className="anim-fade-up flex items-center gap-3 mb-5" style={{ animationDelay: "120ms" }}>
        <h2 style={{ fontSize: 10, fontWeight: 900, color: "#6b7280", letterSpacing: "0.28em", textTransform: "uppercase", margin: 0 }}>
          Warden Controls
        </h2>
        <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, #E5E7EB, transparent)" }} />
      </div>

      {/* ═══ WHITE BENTO CARDS GRID ═══════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card, i) => (
          <Link
            key={card.href}
            href={card.href}
            className="anim-fade-up warden-card"
            style={{
              animationDelay: `${i * 80}ms`,
              background: "#fff",
              border: "1px solid #F3F4F6",
              borderRadius: "2rem",
              padding: "20px 20px",
              minHeight: 160,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              position: "relative",
              overflow: "hidden",
              textDecoration: "none",
            }}
          >
            {/* Subtle colour wash in top-right corner */}
            <div style={{
              position: "absolute", top: -20, right: -20,
              width: 80, height: 80, borderRadius: "50%",
              background: card.iconBg,
              filter: "blur(18px)",
              opacity: 0.8,
            }} />

            {/* Top row: icon + AI badge / arrow */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 1 }}>
              {/* Icon circle */}
              <div
                className="card-icon"
                style={{
                  width: 50, height: 50, borderRadius: 16,
                  background: card.iconBg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: card.iconColor,
                }}
              >
                {card.icon}
              </div>

              {/* Right side: AI badge or arrow */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                {card.isAI && (
                  /* ── Glowing gold AI pill badge ── */
                  <span
                    className="ai-badge-glow"
                    style={{
                      background: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
                      color: "#fff",
                      fontSize: 9,
                      fontWeight: 900,
                      letterSpacing: "0.18em",
                      padding: "3px 9px",
                      borderRadius: 999,
                      border: "1px solid rgba(245,158,11,0.6)",
                      textTransform: "uppercase",
                    }}
                  >
                    AI ✦
                  </span>
                )}
                <span
                  className="card-arrow"
                  style={{ fontSize: 12, fontWeight: 900, color: "#374151" }}
                >
                  →
                </span>
              </div>
            </div>

            {/* Bottom text */}
            <div style={{ position: "relative", zIndex: 1, marginTop: 16 }}>
              <p style={{ fontWeight: 800, fontSize: 16, color: "#111827", margin: 0, letterSpacing: "-0.01em" }}>
                {card.title}
              </p>
              <p style={{ fontSize: 12, fontWeight: 500, color: "#9ca3af", marginTop: 4, lineHeight: 1.5, margin: "4px 0 0" }}>
                {card.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* ═══ STATUS FOOTER ════════════════════════════════════════ */}
      <div
        className="anim-fade-up mt-8 flex items-center justify-between px-5 py-4 rounded-[1.5rem]"
        style={{
          background: "#fff",
          border: "1px solid #F3F4F6",
          boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
          animationDelay: "400ms",
        }}
      >
        {/* Mess Status chip */}
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "#ECFDF5",
          border: "1px solid #A7F3D0",
          padding: "6px 14px", borderRadius: 999,
        }}>
          <span
            className="mess-dot"
            style={{ width: 7, height: 7, borderRadius: "50%", background: "#10B981", flexShrink: 0 }}
          />
          <span style={{ fontSize: 11, fontWeight: 800, color: "#065F46", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Mess Status: Open
          </span>
        </div>

        {/* Version tag */}
        <span style={{ fontSize: 11, fontWeight: 700, color: "#D1D5DB", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          Warden v2.0
        </span>
      </div>

    </div>
  )
}