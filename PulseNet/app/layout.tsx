import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

export const metadata: Metadata = {
  title: "PulseNet | Ambient AI Workspace",
  description: "A calm, futuristic student dashboard for focus, understanding, and insight.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-[#0F172A] text-[#E2E8F0] antialiased">
        {children}
      </body>
    </html>
  )
}
