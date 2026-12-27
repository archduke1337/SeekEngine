import type { Metadata } from 'next'
import Link from 'next/link'
import { Surface, Typography } from '@heroui/react'
import Hero from '../components/home/Hero'
import SearchBar from '../components/search/SearchBar'

export const metadata: Metadata = {
  title: 'SeekEngine | Web Search with Sources',
  alternates: { canonical: '/' },
  description:
    'A research prototype for AI-assisted web search. Read answers and open the retrieved sources alongside them.',
}

const STARTERS = [
  'How does a vector index work?',
  'Compare BM25 and neural retrieval',
  'What changed in Next.js 16?',
  'Explain LoRA fine-tuning',
]

const FACTS = [
  {
    title: 'Live sources',
    body: 'Configured search providers run in parallel. Results are merged by URL.',
  },
  {
    title: 'Grounded answer',
    body: 'The browser passes retrieved excerpts to the answer model.',
  },
  {
    title: 'Source links',
    body: 'Open the retrieved pages to check whether they support a claim.',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-700">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-32">
        <Hero />

        {/* Search */}
        <div className="mt-6 w-full max-w-[620px] sm:mt-8">
          <SearchBar />
        </div>

        {/* Starter queries — real links, so they are crawlable, shareable and
            work without JavaScript. Swap for <PromptSuggestion> once
            @heroui-pro/react is installed. */}
        <section aria-label="Example searches" className="mt-10 w-full max-w-[620px]">
          <Typography type="body-xs" color="muted" className="mb-2 px-1">
            Try asking
          </Typography>
          <ul className="flex flex-wrap items-center gap-2">
            {STARTERS.map((query) => (
              <li key={query}>
                <Link
                  href={`/results?q=${encodeURIComponent(query)}`}
                  className="inline-flex items-center min-h-11 rounded-full border border-separator bg-surface px-3 py-2 text-sm text-muted transition-colors hover:border-foreground/20 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {query}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* What you get — three quiet facts on real surface tokens */}
        <section aria-labelledby="how-it-works" className="mt-14 w-full max-w-[620px] sm:mt-16">
          <Typography id="how-it-works" type="h2" className="mb-3 text-base font-semibold">
            How SeekEngine answers
          </Typography>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {FACTS.map((fact) => (
              <Surface
                key={fact.title}
                variant="secondary"
                className="rounded-lg px-4 py-3.5"
              >
                <Typography type="body-sm" weight="semibold" className="text-foreground">
                  {fact.title}
                </Typography>
                <Typography type="body-xs" color="muted" className="mt-1 leading-relaxed">
                  {fact.body}
                </Typography>
              </Surface>
            ))}
          </div>
          <a href="https://archduke.is-a.dev/research/seekengine" className="mt-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4">Read the research paper</a>
        </section>
      </div>
    </main>
  )
}
