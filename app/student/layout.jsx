// This layout wraps ALL student pages
// Navbar defined here appears on every student page
// No need to add navbar in every page separately

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { SessionProvider } from "next-auth/react"

/* ─── Nav items with SVG icons ───────────────────────────────────── */
const navItems = [
  {
    href: "/student/dashboard",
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
    accent: "#059669",
  },
  {
    href: "/student/issues",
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
    accent: "#ef4444",
  },
  {
    href: "/student/skip-meal",
    label: "Skip Meal",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/>
        <line x1="7" y1="2" x2="7" y2="11"/>
        <path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
        <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2.2"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="white"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/>
        <line x1="7" y1="2" x2="7" y2="11"/>
        <path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
        <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2.2"/>
      </svg>
    ),
    accent: "#f97316",
  },
  {
    href: "/student/menu",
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
    accent: "#10b981",
  },
  {
    href: "/student/my-issues",
    label: "My Issues",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="16" y1="13" x2="8" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="16" y1="17" x2="8" y2="17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    accent: "#8b5cf6",
  },
  {
    href: "/student/guidelines",
    label: "Rules",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
        <line x1="9" y1="7" x2="15" y2="7"/>
        <line x1="9" y1="11" x2="15" y2="11"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
        <line x1="9" y1="7" x2="15" y2="7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="9" y1="11" x2="15" y2="11" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    accent: "#3b82f6",
  },
  {
    href: "/student/notifications",
    label: "Alerts",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 01-3.46 0"/>
      </svg>
    ),
    activeIcon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" d="M13.73 21a2 2 0 01-3.46 0"/>
      </svg>
    ),
    accent: "#f59e0b",
  },
]

export default function StudentLayout({ children }) {
  const pathname = usePathname()

  return (
    <SessionProvider>
      <style>{`
        /* ── Spring pop-up on nav items ── */
        .st-nav-link {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          min-width: 44px;
          text-decoration: none;
          -webkit-tap-highlight-color: transparent;
          transition: transform 0.22s cubic-bezier(.34,1.56,.64,1);
        }
        .st-nav-link:hover  { transform: translateY(-6px) scale(1.14); }
        .st-nav-link:active { transform: scale(0.87) translateY(3px); transition-duration: 0.1s; }

        /* ── Icon pill ── */
        .st-icon-pill {
          width: 40px; height: 32px; border-radius: 11px;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.22s cubic-bezier(.34,1.56,.64,1);
        }
        .st-icon-pill.active {
          box-shadow: 0 4px 14px rgba(0,0,0,0.20);
        }
        .st-nav-link:hover .st-icon-pill:not(.active) {
          background: #f0fdf4;
          transform: scale(1.08);
        }

        /* ── Underline bar ── */
        .st-underline {
          height: 3px; width: 0; border-radius: 2px; margin-top: 1px;
          transition: width 0.25s ease;
        }
        .st-underline.active { width: 20px; }

        /* ── Logout button ── */
        .st-logout {
          font-size: 13px; font-weight: 600; color: #dc2626;
          border: 1px solid #fecaca; padding: 5px 14px; border-radius: 8px;
          background: transparent; cursor: pointer;
          transition: background 0.18s, transform 0.18s, box-shadow 0.18s;
        }
        .st-logout:hover {
          background: #fef2f2; border-color: #f87171;
          transform: scale(1.04); box-shadow: 0 2px 8px rgba(220,38,38,0.18);
        }
        .st-logout:active { transform: scale(0.97); }
      `}</style>

      <div className="min-h-screen" style={{ background:"#F8F9FA" }}>

        {/* ── Top navbar ── */}
        <nav style={{
          background:"#fff", borderBottom:"1px solid #e5e7eb",
          position:"sticky", top:0, zIndex:50,
          boxShadow:"0 1px 8px rgba(5,150,105,0.07)",
        }}>
          <div style={{ maxWidth:896, margin:"0 auto", padding:"12px 16px",
            display:"flex", alignItems:"center", justifyContent:"space-between" }}>

            {/* Brand */}
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{
                width:36, height:36, borderRadius:11,
                background:"linear-gradient(135deg,#059669,#0d9488)",
                display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow:"0 2px 10px rgba(5,150,105,0.35)",
              }}>
                {/* Plate + fork icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <circle cx="11" cy="11" r="4"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>
              <div>
                <p style={{ fontWeight:800, color:"#111827", fontSize:15, margin:0, lineHeight:1.1 }}>MessMate</p>
                <p style={{ fontSize:9, color:"#6b7280", fontWeight:700, margin:0,
                  letterSpacing:"0.07em", textTransform:"uppercase" }}>Student Portal</p>
              </div>
            </div>

            <button className="st-logout" onClick={() => signOut({ callbackUrl:"/login" })}>
              Logout
            </button>
          </div>
        </nav>

        {/* ── Page content ── */}
        <main style={{ maxWidth:896, margin:"0 auto", padding:"24px 16px" }}>
          {children}
        </main>

        {/* ── Bottom nav ── */}
        <nav style={{
          position:"fixed", bottom:0, left:0, right:0,
          background:"rgba(255,255,255,0.97)",
          backdropFilter:"blur(12px)",
          borderTop:"1px solid #e5e7eb",
          zIndex:50,
          boxShadow:"0 -4px 20px rgba(5,150,105,0.07)",
        }}>
          <div style={{
            display:"flex", justifyContent:"space-around", alignItems:"center",
            padding:"6px 4px 8px",
          }}>
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href} className="st-nav-link">
                  {/* Icon pill */}
                  <div
                    className={`st-icon-pill${isActive ? " active" : ""}`}
                    style={isActive ? { background: item.accent } : {}}
                  >
                    <span style={{ color: isActive ? "#fff" : "#374151", display:"flex" }}>
                      {isActive ? item.activeIcon : item.icon}
                    </span>
                  </div>

                  {/* Label — black */}
                  <span style={{
                    fontSize: 9,
                    fontWeight: isActive ? 800 : 600,
                    color: isActive ? item.accent : "#1f2937",
                    letterSpacing: "0.01em",
                    whiteSpace: "nowrap",
                  }}>
                    {item.label}
                  </span>

                  {/* Accent underline */}
                  <div
                    className={`st-underline${isActive ? " active" : ""}`}
                    style={isActive ? { background: item.accent } : {}}
                  />
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Bottom padding so content doesn't hide behind bottom nav */}
        <div className="h-20" />
      </div>
    </SessionProvider>
  )
}