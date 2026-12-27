import Image from 'next/image'

export default function Hero() {
  return (
    <header className="flex w-full flex-col items-center gap-4 text-center sm:gap-6">
      <Image src="/logo.png" alt="" width={56} height={56} className="h-12 w-12 sm:h-14 sm:w-14" priority />
      <h1 className="font-display text-[clamp(3rem,12vw,6rem)] leading-none tracking-[-0.035em] text-foreground">
        Seek<span className="font-display-italic text-foreground/60">Engine</span>
      </h1>
      <p className="max-w-sm px-3 text-[15px] leading-relaxed text-foreground/70 sm:text-base">
        Search the web and check the sources alongside the answer.
      </p>
    </header>
  )
}
