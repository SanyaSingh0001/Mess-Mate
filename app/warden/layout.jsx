"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { SessionProvider } from "next-auth/react"

/* ─── Nav item definitions with real SVG icons ────────────────── */
const navItems = [
  {
    href: "/warden/dashboard",
    label: "Home",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        width="22" height="22">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
        <path d="M9 21V12h6v9"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor"
        width="22" height="22">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
        <path fill="white" d="M9 21V12h6v9"/>
      </svg>
    ),
  },
  {
    href: "/warden/issues",
    label: "Issues",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        width="22" height="22">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
        <line x1="12" y1="9" x2="12" y2="13"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor"
        width="22" height="22">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
        <line x1="12" y1="9" x2="12" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="17" x2="12.01" y2="17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    href: "/warden/menu",
    label: "Menu",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        width="22" height="22">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
        <line x1="8" y1="14" x2="8" y2="14"/>
        <line x1="12" y1="14" x2="12" y2="14"/>
        <line x1="16" y1="14" x2="16" y2="14"/>
        <line x1="8" y1="18" x2="8" y2="18"/>
        <line x1="12" y1="18" x2="12" y2="18"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor"
        width="22" height="22">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="8" y1="2" x2="8" y2="6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="3" y1="10" x2="21" y2="10" stroke="white" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    href: "/warden/notifications",
    label: "Notify",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        width="22" height="22">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 01-3.46 0"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor"
        width="22" height="22">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"
          d="M13.73 21a2 2 0 01-3.46 0"/>
      </svg>
    ),
  },
]

export default function WardenLayout({ children }) {
  const pathname = usePathname()

  return (
    <SessionProvider>
      <style>{`
        /* ── Pop-up spring animation on nav items ── */
        .nav-item-link {
          transition: transform 0.22s cubic-bezier(.34,1.56,.64,1),
                      color 0.18s ease;
          -webkit-tap-highlight-color: transparent;
          cursor: pointer;
        }
        .nav-item-link:hover {
          transform: translateY(-5px) scale(1.12);
        }
        .nav-item-link:active {
          transform: scale(0.88) translateY(2px);
          transition-duration: 0.1s;
        }

        /* ── Active icon background pill ── */
        .nav-icon-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 32px;
          border-radius: 10px;
          transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.22s cubic-bezier(.34,1.56,.64,1);
        }
        .nav-icon-wrap.active {
          background: #10392E;
          box-shadow: 0 4px 14px rgba(16,57,46,0.40);
        }
        .nav-item-link:hover .nav-icon-wrap:not(.active) {
          background: #F0FDF4;
          transform: scale(1.08);
        }

        /* ── Active underline indicator ── */
        .nav-underline {
          height: 3px;
          width: 0;
          border-radius: 2px;
          margin-top: 2px;
          background: linear-gradient(90deg, #10392E, #16a34a);
          transition: width 0.25s ease;
        }
        .nav-underline.active { width: 20px; }

        /* ── Top navbar brand ── */
        .top-navbar {
          background: #fff;
          border-bottom: 1px solid #E5E7EB;
          position: sticky;
          top: 0;
          z-index: 50;
          box-shadow: 0 1px 8px rgba(16,57,46,0.08);
        }

        /* ── Logout button hover ── */
        .logout-btn {
          font-size: 13px;
          font-weight: 600;
          color: #DC2626;
          border: 1px solid #FECACA;
          padding: 5px 14px;
          border-radius: 8px;
          background: transparent;
          cursor: pointer;
          transition: background 0.18s, color 0.18s, transform 0.18s, box-shadow 0.18s;
        }
        .logout-btn:hover {
          background: #FEF2F2;
          border-color: #F87171;
          transform: scale(1.04);
          box-shadow: 0 2px 8px rgba(220,38,38,0.18);
        }
        .logout-btn:active {
          transform: scale(0.97);
        }
      `}</style>

      <div className="min-h-screen" style={{ background: "#F8F9FA" }}>

        {/* ── Top navbar ── */}
        <nav className="top-navbar">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {/* Brand icon: styled shield/building */}
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: "linear-gradient(135deg, #10392E, #16a34a)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 2px 8px rgba(16,57,46,0.30)",
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7l-9-5z"/>
                </svg>
              </div>
              <div>
                <p style={{ fontWeight: 800, color: "#111827", fontSize: 15, margin: 0, lineHeight: 1.1 }}>
                  MessMate
                </p>
                <p style={{ fontSize: 10, color: "#6b7280", fontWeight: 600, margin: 0, letterSpacing: "0.06em" }}>
                  WARDEN PORTAL
                </p>
              </div>
            </div>

            <button
              className="logout-btn"
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              Logout
            </button>
          </div>
        </nav>

        {/* ── Page content ── */}
        <main className="max-w-4xl mx-auto px-4 py-6">
          {children}
        </main>

        {/* ── Bottom nav ── */}
        <nav style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(12px)",
          borderTop: "1px solid #E5E7EB",
          zIndex: 50,
          boxShadow: "0 -4px 20px rgba(16,57,46,0.07)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "6px 4px 8px" }}>
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-item-link"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 2,
                    textDecoration: "none",
                    minWidth: 52,
                  }}
                >
                  {/* Icon container */}
                  <div className={`nav-icon-wrap${isActive ? " active" : ""}`}>
                    <span style={{ color: isActive ? "#fff" : "#6b7280", display: "flex" }}>
                      {isActive ? item.activeIcon : item.icon}
                    </span>
                  </div>

                  {/* Label */}
                  <span style={{
                    fontSize: 10,
                    fontWeight: isActive ? 800 : 600,
                    color: isActive ? "#10392E" : "#374151",
                    letterSpacing: isActive ? "0.01em" : 0,
                  }}>
                    {item.label}
                  </span>

                  {/* Green underline */}
                  <div className={`nav-underline${isActive ? " active" : ""}`} />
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