import { beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * Regression tests for cross-request cancellation in the search fan-out.
 *
 * The in-flight de-duplication map used to store a promise created with the
 * *first* caller's AbortSignal. Every later caller awaiting the same query
 * inherited that signal, so one visitor navigating away aborted the search for
 * everyone else asking the same thing. These tests pin the fixed behaviour:
 * an abort only affects the caller that aborted.
 */

const delay = <T,>(ms: number, value: T): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms))

const result = (link: string) => ({ title: `t-${link}`, link, snippet: 's', source: 'mock' })

vi.mock('../src/lib/serpapi', () => ({
  getSerpResults: () => delay(30, [result('https://a.test/1')]),
}))
vi.mock('../src/lib/google-search', () => ({
  getWebSearchResults: () => delay(30, [result('https://a.test/2')]),
}))
vi.mock('../src/lib/exa', () => ({
  getExaResults: () => delay(30, [result('https://a.test/3')]),
}))
vi.mock('../src/lib/duckduckgo', () => ({
  getDuckDuckGoResults: () => delay(30, [result('https://a.test/4')]),
}))

describe('getSearchContext abort isolation', () => {
  let getSearchContext: typeof import('../src/lib/search-context').getSearchContext

  beforeEach(async () => {
    vi.resetModules()
    ;({ getSearchContext } = await import('../src/lib/search-context'))
  })

  it('rejects only the caller that aborted', async () => {
    const controller = new AbortController()

    const aborted = getSearchContext('same query', undefined, controller.signal)
    const spectator = getSearchContext('same query')

    controller.abort()

    await expect(aborted).rejects.toMatchObject({ name: 'AbortError' })

    // The other caller shares the same in-flight de-duplication entry and must
    // still receive results.
    const value = await spectator
    expect(value.results.length).toBeGreaterThan(0)
    expect(value.cached).toBe(false)
  })

  it('still serves a later caller from the same in-flight request', async () => {
    const first = getSearchContext('shared')
    const second = getSearchContext('shared')

    const [a, b] = await Promise.all([first, second])
    expect(a.results.map((r) => r.link)).toEqual(b.results.map((r) => r.link))
  })

  it('rejects immediately when the signal is already aborted', async () => {
    const controller = new AbortController()
    controller.abort()

    await expect(getSearchContext('pre-aborted', undefined, controller.signal)).rejects.toMatchObject({
      name: 'AbortError',
    })
  })
})
