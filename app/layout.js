// Root layout wraps every single page
// Toaster here = notifications work everywhere
// No need to add Toaster in every page separately
// SessionProvider here = useSession works everywhere

"use client"

import { Toaster } from "react-hot-toast"
import { SessionProvider } from "next-auth/react"
import "./globals.css"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider refetchOnWindowFocus={true}>
          <Toaster position="top-center" />
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}