import Link from "next/link"
import Image from "next/image"
import { ArrowRightIcon, DropletsIcon, Link2Icon, SparklesIcon } from "lucide-react"

import { CapsuleMark, LogoMark } from "@/components/logo"
import { LiveFeed } from "@/components/live-feed"
import { VaultMeter } from "@/components/vault-meter"
import { Button } from "@/components/ui/button"

const TICKER_ITEMS = [
  "creator fees → vault → holders",
  "automatic airdrop",
  "no silent wallet",
  "pump.fun community",
  "100% of fees leave the creator",
  "$AIRDOG",
  "holders get watered",
  "official CA only",
]

const STEPS = [
  {
    icon: Link2Icon,
    title: "One official coin",
    body: "The Airdog CA lives in the project files. Nobody else can import a mint on this site.",
  },
  {
    icon: DropletsIcon,
    title: "Fees hit the vault",
    body: "Creator fees from trading land in the vault wallet. Nothing parks in a founder pocket.",
  },
  {
    icon: SparklesIcon,
    title: "Holders get paid automatically",
    body: "Airdog sends those fees to holders by bag size. No claim button. No waitlist.",
  },
]

export default function HomePage() {
  const loop = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 py-10 sm:py-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <p className="sticker inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.22em]">
            Pump.fun community airdrop
          </p>
          <h1 className="font-heading text-5xl leading-[0.95] text-ink sm:text-7xl">
            Airdog drops the fees. Holders catch them.
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Every creator fee on the Airdog coin airdrops to holders automatically. Live stats come
            from the official CA — not from a public import form.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button nativeButton={false} render={<Link href="/drip" />} size="lg" className="font-heading text-lg">
              Live stats
              <ArrowRightIcon />
            </Button>
            <Button nativeButton={false} render={<Link href="/claim" />} variant="outline" size="lg">
              How payouts work
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="sticker relative overflow-hidden rounded-[2rem]">
            <Image
              src="/brand/airdog-balloon.png"
              alt="Airdog hanging from a hot air balloon, dropping the airdrop"
              width={900}
              height={900}
              className="h-auto w-full object-cover"
              priority
            />
            <LogoMark className="absolute bottom-4 left-4 size-20 shadow-[4px_4px_0_#1b2a24] sm:size-24" />
            <CapsuleMark className="floaty absolute top-4 right-4 size-16 sm:size-20" />
          </div>
        </div>
      </section>

      <div className="sticker overflow-hidden rounded-full py-2">
        <div className="marquee-track flex w-max gap-8 px-4 font-mono text-sm text-ink">
          {loop.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-8">
              {item}
              <span className="text-primary">●</span>
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <VaultMeter />
        <LiveFeed limit={4} />
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        {STEPS.map((step) => (
          <div key={step.title} className="sticker rounded-2xl p-5">
            <step.icon className="size-6 text-emerald-700" />
            <h2 className="mt-4 font-heading text-2xl">{step.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
          </div>
        ))}
      </section>

      <section className="sticker-mint rounded-3xl p-8 text-center sm:p-12">
        <h2 className="font-heading text-4xl text-ink sm:text-5xl">Your coin. Their fees. Automatic rain.</h2>
        <p className="mx-auto mt-3 max-w-2xl text-ink/80">
          Holder stats turn on when the official CA is live in the env file. The vault already tracks
          the fee wallet.
        </p>
        <div className="mt-6">
          <Button nativeButton={false} render={<Link href="/drip" />} size="lg" className="font-heading text-lg">
            Open live drip
          </Button>
        </div>
      </section>
    </div>
  )
}
