import Image from "next/image"

import { cn } from "@/lib/utils"

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/airdog-mascot.png"
      alt="Airdog mascot"
      width={72}
      height={72}
      className={cn("rounded-full border-[3px] border-ink object-cover", className)}
      priority
    />
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-heading tracking-wide text-ink", className)}>
      Airdog
    </span>
  )
}

export function CapsuleMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/capsule.png"
      alt=""
      width={120}
      height={120}
      className={cn("object-contain", className)}
    />
  )
}
