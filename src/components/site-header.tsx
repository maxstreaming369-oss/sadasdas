"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon } from "lucide-react"

import { LogoMark, Wordmark } from "@/components/logo"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useDrip } from "@/components/drip-provider"
import { shortWallet } from "@/lib/format"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/drip", label: "Live drip" },
  { href: "/claim", label: "Holders" },
]

function NavLinks({ onClick }: { onClick?: () => void }) {
  const pathname = usePathname()
  return (
    <>
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onClick}
          className={cn(
            "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
            pathname === link.href
              ? "bg-primary text-primary-foreground"
              : "text-foreground/75 hover:bg-muted hover:text-foreground"
          )}
        >
          {link.label}
        </Link>
      ))}
    </>
  )
}

export function SiteHeader() {
  const { state, connect, disconnect } = useDrip()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <LogoMark className="size-11" />
          <div className="leading-none">
            <Wordmark className="block text-2xl" />
            <span className="eyebrow">
              ${state.token.ticker} · {state.token.mint ? "auto airdrop" : "waiting on CA"}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLinks />
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {state.connectedWallet ? (
            <Button variant="outline" onClick={disconnect}>
              {shortWallet(state.connectedWallet)}
            </Button>
          ) : (
            <Button onClick={connect}>Connect degen</Button>
          )}

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </Button>

          <Sheet open={menuOpen} onOpenChange={(open) => setMenuOpen(open)}>
            <SheetContent side="right" className="bg-background">
              <SheetHeader>
                <SheetTitle>Airdog</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-2 px-4">
                <NavLinks onClick={() => setMenuOpen(false)} />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
