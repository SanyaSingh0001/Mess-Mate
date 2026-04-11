// Root layout wraps every single page
// Toaster here = notifications work everywhere
// No need to add Toaster in every page separately

import { Toaster } from "react-hot-toast"
import "./globals.css"

export const metadata = {
  title: "MessMate",
  description: "Smart Mess Management"
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Toaster position="top-center" />
        {children}
      </body>
    </html>
  )
}