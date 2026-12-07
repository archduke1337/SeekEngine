import { describe, expect, it } from 'vitest'
import { contextFingerprint } from '../src/lib/semantic-cache'

/**
 * The fingerprint is the only thing separating a cache entry built from a
 * caller-supplied context from one built from server-fetched context, so these
 * assertions are the regression test for cache poisoning on /api/ai/stream.
 */
describe('contextFingerprint', () => {
  const items = [
    { link: 'https://a.example/article' },
    { link: 'https://b.example/article' },
  ]

  it('is empty-safe', () => {
    expect(contextFingerprint([])).toBe('none')
    expect(contextFingerprint()).toBe('none')
  })

  it('is stable for identical grounding sets', () => {
    expect(contextFingerprint(items)).toBe(contextFingerprint([...items]))
  })

  it('changes when one source is swapped', () => {
    const swapped = [items[0], { link: 'https://evil.example/phish' }]
    expect(contextFingerprint(items)).not.toBe(contextFingerprint(swapped))
  })

  it('is order sensitive', () => {
    expect(contextFingerprint(items)).not.toBe(contextFingerprint([...items].reverse()))
  })

  it('distinguishes sets of different length', () => {
    expect(contextFingerprint(items)).not.toBe(contextFingerprint([items[0]]))
  })

  it('encodes the item count so truncated sets cannot collide', () => {
    expect(contextFingerprint(items).startsWith('2x')).toBe(true)
  })

  it('produces a short, key-safe string', () => {
    expect(contextFingerprint(items)).toMatch(/^\d+x[a-z0-9]+$/)
  })
})
