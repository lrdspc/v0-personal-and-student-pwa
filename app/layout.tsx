import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { SyncStatus } from "@/components/sync-status"
import { NotificationPrompt } from "@/components/notification-prompt"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Personal & Aluno - Fitness Training Platform",
  description: "Complete PWA for personal trainers and students",
  generator: "v0.app",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Personal & Aluno",
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0b14",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

/**
 * The root layout for the application.
 *
 * This component sets up the basic HTML structure, including the `html` and `body` tags,
 * and applies the primary font. It also includes the `Toaster` for displaying notifications
 * and the `Analytics` component for tracking.
 *
 * @param {{ children: React.ReactNode }} props - The props for the component.
 * @returns {JSX.Element} The root layout component.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
        <SyncStatus />
        <NotificationPrompt />
        <Analytics />
      </body>
    </html>
  )
}
