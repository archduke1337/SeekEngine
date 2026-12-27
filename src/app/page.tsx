import type { Metadata } from 'next'
import Link from 'next/link'
import { Surface, Typography } from '@heroui/react'
import Hero from '../components/home/Hero'
import SearchBar from '../components/search/SearchBar'

/**
 * Home — server component.
 *
 * Not `'use client'`: the headline, starter queries and the "how it works"
 * strip ship as static HTML with no hydration cost. Only the search field and
 * the animated hero are client components.
 *
 * Internal navigation uses next/link (client-side routing) rather than HeroUI
 * Link, which renders a plain anchor and would trigger full page loads.
 */

export const metadata: Metadata = {
  title: 'SeekEngine | Sync of Human Intent',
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
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col items-center justify-center px-5 pb-20 sm:px-6 sm:pb-24">
        <Hero />

        {/* Search */}
        <div className="mt-6 w-full max-w-[620px] animate-fade-in-up animate-delay-100 sm:mt-8">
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
                  className="inline-flex items-center rounded-full border border-separator bg-surface px-3 py-1.5 text-xs text-muted transition-colors hover:border-foreground/20 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {query}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* What you get — three quiet facts on real surface tokens */}
        <section aria-labelledby="how-it-works" className="mt-14 w-full max-w-[620px] sm:mt-16">
          <Typography id="how-it-works" type="h2" className="sr-only">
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
        </section>
      </div>
    </main>
  )
}
