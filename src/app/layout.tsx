import type { Metadata } from "next"
import { Bangers, Geist, Geist_Mono } from "next/font/google"

import { DripProvider } from "@/components/drip-provider"
import { DripRain } from "@/components/drip-rain"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const bangers = Bangers({
  weight: "400",
  variable: "--font-bangers",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Airdog — creator fees airdrop themselves",
  description:
    "Airdog is the Pump.fun community airdrop. Link your coin. Every creator fee dumps into a vault and automatically rains on holders.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bangers.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <TooltipProvider>
            <DripProvider>
              <DripRain />
              <div className="relative z-10 flex min-h-full flex-1 flex-col">
                <SiteHeader />
                <main className="flex flex-1 flex-col">{children}</main>
                <SiteFooter />
              </div>
              <Toaster />
            </DripProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
