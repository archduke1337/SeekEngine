import Image from 'next/image'
import Link from 'next/link'

const PAPER = 'https://archduke.is-a.dev/research/seekengine'
const SOURCE = 'https://github.com/archduke1337/SeekEngine'

const steps = [
  ['Retrieve', 'Configured search providers run in parallel. SeekEngine merges results and removes duplicate links.'],
  ['Answer', 'The browser waits for retrieval, then sends a bounded set of excerpts to the answer model. The pages remain visible beside the response.'],
  ['Handle an outage', 'If no provider can start an answer, the prototype can show linked excerpts instead. When there are no sources, the browser reports that it cannot ground an answer.'],
]

const actionClass = 'inline-flex min-h-11 items-center rounded-md px-3 py-2 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4'

export default function AboutContent() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 pb-20 pt-24 sm:px-6 sm:pt-28">
      <header className="mb-10 sm:mb-14">
        <p className="mb-3 text-sm font-medium text-foreground/65">Open-source research prototype</p>
        <h1 className="font-display text-[clamp(2.6rem,8vw,4.75rem)] leading-[.95] tracking-tight">
          About SeekEngine
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg">
          Can web search give a language model enough evidence to make fewer unsupported claims? SeekEngine is the prototype I built to investigate that question.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={PAPER} className={`${actionClass} bg-foreground text-background`}>Read the research paper</a>
          <Link href="/" className={actionClass}>Try the prototype</Link>
        </div>
      </header>

      <figure className="mb-10 overflow-hidden rounded-lg border border-foreground/10 bg-black sm:mb-14">
        <Image src="/images/about-hero.png" alt="SeekEngine artwork showing four observers framed by spotlights" width={1600} height={1200} sizes="(max-width: 768px) calc(100vw - 2.5rem), 720px" className="h-auto w-full" />
      </figure>

      <section aria-labelledby="workflow" className="mb-10 border-t border-foreground/10 pt-6">
        <h2 id="workflow" className="text-2xl font-semibold tracking-tight">How it works</h2>
        <dl className="mt-4 divide-y divide-foreground/10">
          {steps.map(([title, description]) => (
            <div key={title} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
              <dt className="font-medium">{title}</dt>
              <dd className="leading-relaxed text-foreground/75">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="evidence" className="border-t border-foreground/10 pt-6">
        <h2 id="evidence" className="text-2xl font-semibold tracking-tight">What the evidence shows</h2>
        <div className="mt-4 max-w-[65ch] space-y-4 leading-relaxed text-foreground/75">
          <p>The paper audits the source-to-answer path and measures the local fallback with fixed excerpts. Measuring whether the prototype reduces hallucinations still requires a controlled accuracy comparison.</p>
          <p>Sources can be incomplete, and the model can misread them. Open the original page before relying on a factual claim.</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={SOURCE} className={actionClass}>View source on GitHub</a>
          <Link href="/docs" className={actionClass}>Self-hosting docs</Link>
        </div>
      </section>
    </main>
  )
}
