import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t-[3px] border-ink bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          Airdog airdrops creator fees to holders automatically. Not financial advice. Not affiliated
          with Pump.fun.
        </p>
        <Link href="/drip" className="font-medium text-ink hover:text-emerald-700">
          Live stats
        </Link>
      </div>
    </footer>
  )
}
