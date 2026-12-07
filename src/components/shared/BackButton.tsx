'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@heroui/react'

/**
 * BackButton — history.back() with a fallback to home if there's no history.
 * Isolated as a client component so the parent page can stay a server component
 * (which is required for `export const metadata`).
 */
export default function BackButton() {
  const router = useRouter()

  return (
    <Button
      variant="outline"
      size="md"
      onPress={() => {
        if (typeof window !== 'undefined' && window.history.length > 1) {
          window.history.back()
        } else if (typeof window !== 'undefined') {
          router.push('/')
        }
      }}
      aria-label="Go back to the previous page"
    >
      Go Back
    </Button>
  )
}
