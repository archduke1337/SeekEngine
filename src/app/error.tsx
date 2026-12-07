'use client'

import { useEffect } from 'react'
import { Button } from '@heroui/react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-6 bg-background text-foreground">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-full bg-destructive/10 flex items-center justify-center">
          <svg className="w-6 h-6 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M4.93 19.07a10 10 0 1114.14 0 10 10 0 01-14.14 0z" />
          </svg>
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-2">Something went wrong</h1>
          <p className="text-sm text-muted-foreground">
            An unexpected error occurred. You can try again, or reload the page.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <Button variant="primary" size="md" onPress={reset}>
            Try again
          </Button>
          <Button variant="outline" size="md" onPress={() => window.location.reload()}>
            Reload page
          </Button>
        </div>
      </div>
    </main>
  )
}
