"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"

const navItems = [
    { href: "/warden/dashboard", label: "Home", icon: "🏠" },
    { href: "/warden/issues", label: "Issues", icon: "⚠️" },
    { href: "/warden/menu", label: "Menu", icon: "📅" },
    { href: "/warden/notifications", label: "Notify", icon: "🔔" },
]

export default function WardenLayout({ children }) {
    const pathname = usePathname()

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white border-b border-gray-200
                      sticky top-0 z-50 shadow-sm">
                <div className="max-w-4xl mx-auto px-4 py-3
                        flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">🏫</span>
                        <span className="font-bold text-gray-800 text-lg">
                            MessMate — Warden
                        </span>
                    </div>
                    <button
                        onClick={() => signOut({ callbackUrl: "/login" })}
                        className="text-sm text-red-500 hover:text-red-600
                       font-medium border border-red-200
                       px-3 py-1 rounded-lg hover:bg-red-50"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-4 py-6">
                {children}
            </main>

            <nav className="fixed bottom-0 left-0 right-0 bg-white
                      border-t border-gray-200 z-50">
                <div className="flex justify-around items-center py-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center p-2 rounded-lg
                          text-xs transition-colors
                          ${pathname === item.href
                                    ? "text-blue-600"
                                    : "text-gray-400"
                                }`}
                        >
                            <span className="text-xl">{item.icon}</span>
                            <span className="mt-0.5">{item.label}</span>
                        </Link>
                    ))}
                </div>
            </nav>

            <div className="h-20" />
        </div>
    )
}