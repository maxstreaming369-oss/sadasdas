import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="font-heading text-5xl text-ink">This page rugged.</h1>
      <p className="text-muted-foreground">The drip is still on. You just took a wrong candle.</p>
      <Button nativeButton={false} render={<Link href="/" />} size="lg">
        Back to Airdog
      </Button>
    </div>
  )
}
