'use client'

/**
 * PageTransition — route-change fade.
 *
 * Deliberately does NOT call `useSearchParams()`.
 *
 * `useSearchParams()` inside a boundary that wraps the whole page subtree
 * forces every route out of static prerendering: the prerendered HTML became
 * an empty Suspense hole and the entire page body was rendered on the client.
 * It also keyed the animation on the query string, so changing a result filter
 * (?time=w) remounted and re-faded the whole results page.
 *
 * Keying on the pathname alone keeps the transition for real navigations while
 * letting page bodies prerender and ship as real HTML.
 */

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { type ReactNode } from 'react'

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const prefersReducedMotion = useReducedMotion()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{
          opacity: 0,
          y: prefersReducedMotion ? 0 : 8,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: prefersReducedMotion ? 0 : -8,
        }}
        transition={{
          duration: 0.4,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
