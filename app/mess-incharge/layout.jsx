"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { SessionProvider } from "next-auth/react"

/* ─── Nav SVG icons ─────────────────────────────────────────────── */
const navItems = [
  {
    href: "/mess-incharge/dashboard",
    label: "Home",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
        <path d="M9 21V12h6v9"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
        <path fill="white" d="M9 21V12h6v9"/>
      </svg>
    ),
  },
  {
    href: "/mess-incharge/skip-data",
    label: "Skips",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        {/* Fork + crossed = skip */}
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/>
        <line x1="7" y1="2" x2="7" y2="11"/>
        <path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
        <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2.5" stroke="currentColor"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="white"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/>
        <line x1="7" y1="2" x2="7" y2="11"/>
        <path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
        <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2.5"/>
      </svg>
    ),
  },
  {
    href: "/mess-incharge/issues",
    label: "Issues",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
        <line x1="12" y1="9" x2="12" y2="13"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
        <line x1="12" y1="9" x2="12" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="17" x2="12.01" y2="17" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    href: "/mess-incharge/menu",
    label: "Menu",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <rect x="3" y="4" width="18" height="18" rx="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8"  y1="2" x2="8"  y2="6"/>
        <line x1="3"  y1="10" x2="21" y2="10"/>
        <line x1="8"  y1="14" x2="16" y2="14"/>
        <line x1="8"  y1="18" x2="13" y2="18"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <rect x="3" y="4" width="18" height="18" rx="2"/>
        <line x1="16" y1="2" x2="16" y2="6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="8"  y1="2" x2="8"  y2="6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="3"  y1="10" x2="21" y2="10" stroke="white" strokeWidth="2"/>
        <line x1="8"  y1="14" x2="16" y2="14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="8"  y1="18" x2="13" y2="18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
]

/* accent colour per section (matches dashboard cards) */
const accentMap = {
  "/mess-incharge/dashboard": "#059669",
  "/mess-incharge/skip-data": "#f97316",
  "/mess-incharge/issues":    "#ef4444",
  "/mess-incharge/menu":      "#10b981",
}

export default function MessInchargeLayout({ children }) {
  const pathname = usePathname()

  return (
    <SessionProvider>
      <style>{`
        /* ── Spring pop-up on nav items ── */
        .mi-nav-link {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          min-width: 52px;
          text-decoration: none;
          -webkit-tap-highlight-color: transparent;
          transition: transform 0.22s cubic-bezier(.34,1.56,.64,1);
        }
        .mi-nav-link:hover  { transform: translateY(-6px) scale(1.14); }
        .mi-nav-link:active { transform: scale(0.87) translateY(3px); transition-duration: 0.1s; }

        /* ── Icon pill container ── */
        .mi-icon-pill {
          width: 42px; height: 34px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.22s cubic-bezier(.34,1.56,.64,1);
        }
        .mi-icon-pill.active {
          box-shadow: 0 4px 16px rgba(5,150,105,0.40);
        }
        .mi-nav-link:hover .mi-icon-pill:not(.active) {
          background: #f0fdf4;
          transform: scale(1.08);
        }

        /* ── Glowing underline bar ── */
        .mi-underline {
          height: 3px; width: 0;
          border-radius: 2px;
          margin-top: 1px;
          background: linear-gradient(90deg, #059669, #10b981);
          transition: width 0.25s ease;
        }
        .mi-underline.active { width: 22px; }

        /* ── Logout button ── */
        .mi-logout {
          font-size: 13px; font-weight: 600;
          color: #dc2626;
          border: 1px solid #fecaca;
          padding: 5px 14px; border-radius: 8px;
          background: transparent; cursor: pointer;
          transition: background 0.18s, transform 0.18s, box-shadow 0.18s;
        }
        .mi-logout:hover {
          background: #fef2f2;
          border-color: #f87171;
          transform: scale(1.04);
          box-shadow: 0 2px 8px rgba(220,38,38,0.18);
        }
        .mi-logout:active { transform: scale(0.97); }

        /* ── Top nav brand ── */
        .mi-top-nav {
          background: #fff;
          border-bottom: 1px solid #e5e7eb;
          position: sticky; top: 0; z-index: 50;
          box-shadow: 0 1px 8px rgba(5,150,105,0.08);
        }
      `}</style>

      <div className="min-h-screen" style={{ background: "#F8F9FA" }}>

        {/* ── Top navbar ───────────────────────────────────────── */}
        <nav className="mi-top-nav">
          <div style={{
            maxWidth: 896, margin: "0 auto", padding: "12px 16px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            {/* Brand */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {/* Chef hat icon in gradient pill */}
              <div style={{
                width: 36, height: 36, borderRadius: 11,
                background: "linear-gradient(135deg, #059669, #0d9488)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 2px 10px rgba(5,150,105,0.35)",
              }}>
                {/* Chef hat SVG */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 13.87A4 4 0 017.41 6a5.11 5.11 0 019.18 2.92C19.92 9 22 11 22 13.5a3 3 0 01-3 2.5H5a3 3 0 01-3-2.5c0-1.83 1-3.45 2.5-4.25"/>
                  <path d="M5 16.5V19a1 1 0 001 1h12a1 1 0 001-1v-2.5"/>
                  <line x1="9" y1="20" x2="9" y2="16.5"/>
                  <line x1="15" y1="20" x2="15" y2="16.5"/>
                </svg>
              </div>

              <div>
                <p style={{ fontWeight: 800, color: "#111827", fontSize: 15, margin: 0, lineHeight: 1.1 }}>
                  MessMate
                </p>
                <p style={{ fontSize: 9, color: "#6b7280", fontWeight: 700, margin: 0, letterSpacing: "0.07em", textTransform: "uppercase" }}>
                  Incharge Portal
                </p>
              </div>
            </div>

            <button className="mi-logout" onClick={() => signOut({ callbackUrl: "/login" })}>
              Logout
            </button>
          </div>
        </nav>

        {/* ── Page content ─────────────────────────────────────── */}
        <main style={{ maxWidth: 896, margin: "0 auto", padding: "24px 16px" }}>
          {children}
        </main>

        {/* ── Bottom nav ───────────────────────────────────────── */}
        <nav style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(12px)",
          borderTop: "1px solid #e5e7eb",
          zIndex: 50,
          boxShadow: "0 -4px 20px rgba(5,150,105,0.07)",
        }}>
          <div style={{
            display: "flex", justifyContent: "space-around", alignItems: "center",
            padding: "6px 4px 8px",
          }}>
            {navItems.map((item) => {
              const isActive = pathname === item.href
              const accent   = accentMap[item.href] ?? "#059669"

              return (
                <Link key={item.href} href={item.href} className="mi-nav-link">
                  {/* Icon pill */}
                  <div
                    className={`mi-icon-pill${isActive ? " active" : ""}`}
                    style={isActive ? { background: accent } : {}}
                  >
                    <span style={{ color: isActive ? "#fff" : "#374151", display: "flex" }}>
                      {isActive ? item.activeIcon : item.icon}
                    </span>
                  </div>

                  {/* Label — black, bold when active */}
                  <span style={{
                    fontSize: 10,
                    fontWeight: isActive ? 800 : 600,
                    color: isActive ? accent : "#1f2937",   /* black-ish when inactive */
                    letterSpacing: "0.01em",
                  }}>
                    {item.label}
                  </span>

                  {/* Glowing underline */}
                  <div
                    className={`mi-underline${isActive ? " active" : ""}`}
                    style={isActive ? { background: `linear-gradient(90deg, ${accent}, #34d399)` } : {}}
                  />
                </Link>
              )
            })}
          </div>
        </nav>

        <div className="h-20" />
      </div>
    </SessionProvider>
  )
}