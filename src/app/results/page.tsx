import { Suspense } from 'react'
import type { Metadata } from 'next'
import ResultsClient from './ResultsClient'

export const metadata: Metadata = {
  title: 'Search Results | SeekEngine',
  description: 'Search results with an answer and supporting links.',
  alternates: { canonical: null },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<ResultsFallback />}>
      <ResultsClient />
    </Suspense>
  )
}

function ResultsFallback() {
  return (
    <main className="min-h-screen bg-background pt-20">
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8" role="status" aria-label="Loading search results">
        <div className="space-y-4">
          <div className="h-6 w-48 rounded bg-foreground/[0.04]" />
          <div className="h-4 w-full max-w-64 rounded bg-foreground/[0.04]" />
        </div>
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl bg-foreground/[0.02] p-5 space-y-3"
            >
              <div className="h-4 w-3/4 rounded bg-foreground/[0.04]" />
              <div className="h-4 w-full rounded bg-foreground/[0.04]" />
              <div className="h-4 w-5/6 rounded bg-foreground/[0.04]" />
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
